from __future__ import annotations

from collections import Counter, defaultdict
from collections.abc import Iterable

from .models import AppResearch, AuditItem


def summarize(records: Iterable[AppResearch]) -> dict:
    rows = list(records)
    by_category: dict[str, Counter] = defaultdict(Counter)
    for row in rows:
        by_category[row.category][row.verdict.value] += 1
    return {
        "total": len(rows),
        "verdicts": dict(Counter(row.verdict.value for row in rows)),
        "access_levels": dict(Counter(row.access_level.value for row in rows)),
        "api_types": dict(Counter(row.api_type.value for row in rows)),
        "mcp_status": dict(Counter(row.mcp_status.value for row in rows)),
        "auth_methods": dict(Counter(method for row in rows for method in row.auth_methods).most_common()),
        "category_verdicts": {category: dict(counts) for category, counts in by_category.items()},
        "average_confidence": round(sum(row.confidence for row in rows) / max(1, len(rows)), 3),
        "low_confidence_ids": [row.id for row in rows if row.confidence < 0.7],
    }


def stratified_sample(records: list[AppResearch], size: int) -> list[AuditItem]:
    if size <= 0:
        return []
    selected: dict[int, tuple[AppResearch, str]] = {}
    dimensions = [
        ("category", lambda row: row.category),
        ("access pattern", lambda row: row.access_level.value),
        ("verdict", lambda row: row.verdict.value),
    ]
    for label, getter in dimensions:
        groups: dict[str, list[AppResearch]] = defaultdict(list)
        for row in records:
            groups[getter(row)].append(row)
        for value, group in sorted(groups.items()):
            candidate = min(group, key=lambda row: (row.confidence, row.id))
            selected.setdefault(candidate.id, (candidate, f"covers {label}: {value}"))
    for row in sorted(records, key=lambda item: (item.confidence, item.id)):
        selected.setdefault(row.id, (row, "lowest remaining confidence"))
        if len(selected) >= size:
            break
    return [
        AuditItem(
            app_id=row.id,
            app_name=row.name,
            category=row.category,
            access_level=row.access_level,
            selected_reason=reason,
        )
        for row, reason in list(selected.values())[:size]
    ]
