from __future__ import annotations

import re

from .models import AppSeed


def slugify(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", name.lower()).strip("_")


def audit_composio_catalog(seeds: list[AppSeed], api_key: str) -> list[dict]:
    """Check which requested apps already exist in Composio's toolkit catalog."""
    from composio import Composio

    client = Composio(api_key=api_key)
    results: list[dict] = []
    for seed in seeds:
        slug = slugify(seed.name)
        try:
            toolkit = client.toolkits.get(slug=slug)
            results.append({"id": seed.id, "name": seed.name, "slug": slug, "exists": True, "toolkit": str(toolkit)})
        except Exception as exc:  # noqa: BLE001 - SDK exception hierarchy varies by release
            results.append({"id": seed.id, "name": seed.name, "slug": slug, "exists": False, "error": type(exc).__name__})
    return results
