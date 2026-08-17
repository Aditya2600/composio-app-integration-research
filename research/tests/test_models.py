from datetime import UTC, datetime

from integration_atlas.analyze import stratified_sample, summarize
from integration_atlas.models import (
    AccessLevel,
    ApiType,
    AppResearch,
    Breadth,
    Evidence,
    McpStatus,
    Verdict,
)


def record(app_id: int = 1, category: str = "CRM") -> AppResearch:
    evidence = [
        Evidence(claim=f"claim {index} is documented", url=f"https://example.com/{index}", source_title="Docs", source_type="official_docs", quote_or_paraphrase="The official documentation supports this claim.")
        for index in range(3)
    ]
    return AppResearch(
        id=app_id,
        name=f"App {app_id}",
        category=category,
        one_line_description="A test application used by the unit test.",
        auth_methods=["oauth2"],
        access_level=AccessLevel.SELF_SERVE,
        access_detail="Developers can create credentials from the dashboard.",
        api_type=ApiType.REST,
        api_breadth=Breadth.BROAD,
        api_detail="The REST API covers common read and write operations.",
        mcp_status=McpStatus.NONE_FOUND,
        mcp_detail="No official MCP server was found.",
        verdict=Verdict.BUILD_NOW,
        blocker="No material blocker for an initial toolkit.",
        confidence=0.9,
        evidence=evidence,
        researched_at=datetime.now(UTC),
        agent_notes=[],
    )


def test_summary_counts_records() -> None:
    payload = summarize([record(1), record(2, "Support")])
    assert payload["total"] == 2
    assert payload["verdicts"]["build_now"] == 2


def test_stratified_sample_is_deterministic() -> None:
    records = [record(1, "CRM"), record(2, "Support"), record(3, "Support")]
    first = stratified_sample(records, 2)
    second = stratified_sample(records, 2)
    assert [item.app_id for item in first] == [item.app_id for item in second]
