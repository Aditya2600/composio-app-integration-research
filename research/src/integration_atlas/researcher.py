from __future__ import annotations

import asyncio
import json
from pathlib import Path
from urllib.parse import urlparse

import httpx
from openai import AsyncOpenAI
from tenacity import retry, retry_if_exception_type, stop_after_attempt, wait_exponential_jitter

from .config import Settings
from .io import write_model
from .models import AppResearch, AppSeed, Critique
from .prompts import CRITIC_INSTRUCTIONS, RESEARCH_INSTRUCTIONS, research_prompt


class ResearchAgent:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.client = AsyncOpenAI(api_key=settings.openai_api_key)
        self.semaphore = asyncio.Semaphore(settings.atlas_max_concurrency)

    @staticmethod
    def _schema(model: type[AppResearch | Critique], name: str) -> dict:
        return {"type": "json_schema", "name": name, "strict": True, "schema": model.model_json_schema()}

    @retry(
        stop=stop_after_attempt(3),
        wait=wait_exponential_jitter(initial=2, max=20),
        retry=retry_if_exception_type((httpx.HTTPError, json.JSONDecodeError, ValueError)),
        reraise=True,
    )
    async def research_one(self, seed: AppSeed) -> AppResearch:
        async with self.semaphore:
            domain = urlparse(seed.website_hint if "://" in seed.website_hint else f"https://{seed.website_hint}").netloc
            response = await self.client.responses.create(
                model=self.settings.openai_model,
                instructions=RESEARCH_INSTRUCTIONS,
                input=research_prompt(seed.name, seed.category, seed.website_hint),
                tools=[{"type": "web_search", "filters": {"allowed_domains": [domain]}}],
                include=["web_search_call.action.sources"],
                text={"format": self._schema(AppResearch, "app_integration_research")},
                store=False,
            )
            record = AppResearch.model_validate_json(response.output_text)
            if (record.id, record.name, record.category) != (seed.id, seed.name, seed.category):
                record = record.model_copy(update={"id": seed.id, "name": seed.name, "category": seed.category})
            return await self.validate_urls(record)

    async def validate_urls(self, record: AppResearch) -> AppResearch:
        async with httpx.AsyncClient(follow_redirects=True, timeout=12) as client:
            checks = await asyncio.gather(
                *(client.head(str(item.url)) for item in record.evidence),
                return_exceptions=True,
            )
        failures = sum(isinstance(result, Exception) or result.status_code >= 400 for result in checks)
        if failures:
            penalty = min(0.25, failures * 0.06)
            record = record.model_copy(update={
                "confidence": max(0, record.confidence - penalty),
                "agent_notes": [*record.agent_notes, f"{failures} evidence URL checks failed; manual review required"],
            })
        return record

    async def critique(self, record: AppResearch) -> Critique:
        async with self.semaphore:
            response = await self.client.responses.create(
                model=self.settings.openai_model,
                instructions=CRITIC_INSTRUCTIONS,
                input=record.model_dump_json(indent=2),
                text={"format": self._schema(Critique, "integration_research_critique")},
                store=False,
            )
        return Critique.model_validate_json(response.output_text)

    async def run_one(self, seed: AppSeed, run_dir: Path, resume: bool = True) -> AppResearch:
        target = run_dir / "records" / f"{seed.id:03d}.json"
        if resume and target.exists():
            return AppResearch.model_validate_json(target.read_text(encoding="utf-8"))
        first_pass = await self.research_one(seed)
        critique = await self.critique(first_pass)
        final = critique.corrected_record if critique.accepted and critique.corrected_record else first_pass
        if not critique.accepted:
            final = final.model_copy(update={
                "confidence": min(final.confidence, 0.64),
                "agent_notes": [*final.agent_notes, *critique.issues],
            })
        write_model(target, final)
        write_model(run_dir / "critiques" / f"{seed.id:03d}.json", critique)
        return final
