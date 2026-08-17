from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from urllib.parse import urlparse

from pydantic import BaseModel, ConfigDict, Field, HttpUrl, field_validator, model_validator


class AccessLevel(StrEnum):
    SELF_SERVE = "self_serve"
    PLAN_GATED = "plan_gated"
    ADMIN_GATED = "admin_gated"
    PARTNER_GATED = "partner_gated"
    OPEN_SOURCE = "open_source"
    UNKNOWN = "unknown"


class ApiType(StrEnum):
    REST = "rest"
    GRAPHQL = "graphql"
    REST_AND_GRAPHQL = "rest_and_graphql"
    SDK_OR_CLI = "sdk_or_cli"
    NONE = "none"
    UNKNOWN = "unknown"


class Breadth(StrEnum):
    BROAD = "broad"
    MODERATE = "moderate"
    NARROW = "narrow"
    NONE = "none"
    UNKNOWN = "unknown"


class McpStatus(StrEnum):
    OFFICIAL = "official"
    COMMUNITY = "community"
    NONE_FOUND = "none_found"
    UNKNOWN = "unknown"


class Verdict(StrEnum):
    BUILD_NOW = "build_now"
    BUILD_WITH_CONDITIONS = "build_with_conditions"
    OUTREACH_REQUIRED = "outreach_required"
    NOT_BUILDABLE = "not_buildable"
    NEEDS_RESEARCH = "needs_research"


class Evidence(BaseModel):
    model_config = ConfigDict(extra="forbid")

    claim: str = Field(min_length=8, max_length=240)
    url: HttpUrl
    source_title: str = Field(min_length=2, max_length=160)
    source_type: str = Field(pattern="^(official_docs|official_help|official_pricing|github|other)$")
    quote_or_paraphrase: str = Field(min_length=8, max_length=400)

    @property
    def domain(self) -> str:
        return urlparse(str(self.url)).netloc.lower().removeprefix("www.")


class AppSeed(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: int = Field(ge=1, le=1000)
    name: str
    category: str
    website_hint: str


class AppResearch(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: int
    name: str
    category: str
    one_line_description: str = Field(min_length=8, max_length=180)
    auth_methods: list[str] = Field(min_length=1, max_length=6)
    access_level: AccessLevel
    access_detail: str = Field(min_length=8, max_length=240)
    api_type: ApiType
    api_breadth: Breadth
    api_detail: str = Field(min_length=8, max_length=300)
    mcp_status: McpStatus
    mcp_detail: str = Field(min_length=4, max_length=240)
    verdict: Verdict
    blocker: str = Field(min_length=4, max_length=240)
    confidence: float = Field(ge=0, le=1)
    evidence: list[Evidence] = Field(min_length=2, max_length=8)
    researched_at: datetime
    agent_notes: list[str] = Field(max_length=8)

    @field_validator("auth_methods")
    @classmethod
    def normalize_auth(cls, values: list[str]) -> list[str]:
        normalized = list(dict.fromkeys(value.strip().lower() for value in values if value.strip()))
        if not normalized:
            raise ValueError("at least one auth method is required")
        return normalized

    @model_validator(mode="after")
    def check_verdict_consistency(self) -> AppResearch:
        if self.api_type == ApiType.NONE and self.verdict == Verdict.BUILD_NOW:
            raise ValueError("an app without an API cannot be marked build_now")
        if self.access_level == AccessLevel.PARTNER_GATED and self.verdict == Verdict.BUILD_NOW:
            raise ValueError("partner-gated apps require outreach or a condition")
        if self.confidence >= 0.8 and len(self.evidence) < 3:
            raise ValueError("high-confidence records require at least three evidence items")
        return self


class Critique(BaseModel):
    model_config = ConfigDict(extra="forbid")

    accepted: bool
    issues: list[str] = Field(max_length=10)
    corrected_record: AppResearch | None
    confidence_delta: float = Field(ge=-1, le=1)


class AuditItem(BaseModel):
    app_id: int
    app_name: str
    category: str
    access_level: AccessLevel
    selected_reason: str
    status: str = "pending"
    reviewer_notes: str = ""


class RunManifest(BaseModel):
    run_id: str
    model: str
    seed_count: int
    completed: int
    failed: int
    started_at: datetime
    finished_at: datetime | None = None
    schema_version: str = "1.0"
