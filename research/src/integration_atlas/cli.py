from __future__ import annotations

import asyncio
import json
from datetime import UTC, datetime
from pathlib import Path
from typing import Annotated

import typer
from rich.console import Console
from rich.progress import Progress

from .analyze import stratified_sample, summarize
from .composio_audit import audit_composio_catalog
from .config import Settings
from .io import load_seeds, read_models, write_models
from .models import AppResearch
from .researcher import ResearchAgent

app = typer.Typer(no_args_is_help=True, help="Evidence-first integration research agent")
console = Console()
DEFAULT_SEEDS = Path(__file__).resolve().parents[3] / "apps.csv"


def _settings() -> Settings:
    try:
        return Settings()
    except Exception as exc:
        console.print("[red]Configuration error.[/red] Copy .env.example to .env and add OPENAI_API_KEY.")
        raise typer.Exit(2) from exc


@app.command()
def research(
    seeds: Annotated[Path, typer.Option(exists=True)] = DEFAULT_SEEDS,
    workers: Annotated[int, typer.Option(min=1, max=24)] = 8,
    resume: Annotated[bool, typer.Option()] = True,
    run_id: Annotated[str, typer.Option()] = "latest",
) -> None:
    """Research every app, critique the record and write resumable JSON artifacts."""
    settings = _settings()
    settings.atlas_max_concurrency = workers
    seed_rows = load_seeds(seeds)
    run_dir = settings.output_dir / run_id
    run_dir.mkdir(parents=True, exist_ok=True)

    async def execute() -> list[AppResearch]:
        agent = ResearchAgent(settings)
        with Progress() as progress:
            task = progress.add_task("Researching apps", total=len(seed_rows))

            async def one(seed):
                try:
                    return await agent.run_one(seed, run_dir, resume=resume)
                finally:
                    progress.advance(task)

            outputs = await asyncio.gather(*(one(seed) for seed in seed_rows), return_exceptions=True)
        failures = [item for item in outputs if isinstance(item, Exception)]
        for failure in failures:
            console.print(f"[yellow]Skipped:[/yellow] {failure}")
        return [item for item in outputs if isinstance(item, AppResearch)]

    started = datetime.now(UTC)
    records = asyncio.run(execute())
    write_models(run_dir / "results.json", sorted(records, key=lambda row: row.id))
    (run_dir / "analysis.json").write_text(json.dumps(summarize(records), indent=2), encoding="utf-8")
    console.print(f"[green]Complete:[/green] {len(records)}/{len(seed_rows)} records in {datetime.now(UTC)-started}")


@app.command()
def analyze(results: Annotated[Path, typer.Argument(exists=True)]) -> None:
    """Create deterministic aggregate findings from a results file."""
    records = read_models(results, AppResearch)
    payload = summarize(records)
    output = results.with_name("analysis.json")
    output.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    console.print(f"Wrote {output}")


@app.command()
def verify(
    results: Annotated[Path, typer.Argument(exists=True)],
    sample: Annotated[int, typer.Option(min=1)] = 20,
) -> None:
    """Generate a stratified human-audit queue across categories, access and verdicts."""
    records = read_models(results, AppResearch)
    queue = stratified_sample(records, min(sample, len(records)))
    output = results.with_name("human-audit.json")
    write_models(output, queue)
    console.print(f"Wrote {len(queue)} audit items to {output}")


@app.command("composio-audit")
def composio_audit(
    seeds: Annotated[Path, typer.Option(exists=True)] = DEFAULT_SEEDS,
) -> None:
    """Check the requested apps against Composio's current toolkit catalog."""
    settings = _settings()
    if not settings.composio_api_key:
        console.print("[red]COMPOSIO_API_KEY is required for this optional command.[/red]")
        raise typer.Exit(2)
    payload = audit_composio_catalog(load_seeds(seeds), settings.composio_api_key)
    output = settings.output_dir / "composio-catalog-audit.json"
    output.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    console.print(f"Wrote {output}")


if __name__ == "__main__":
    app()
