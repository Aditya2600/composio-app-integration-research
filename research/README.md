# Integration Atlas research agent

This directory contains the reproducible research pipeline behind the case-study page.

## What it does

1. Loads the fixed 100-app research set from `apps.csv`.
2. Runs concurrent first-party web research through the OpenAI Responses API.
3. Constrains every result to a strict Pydantic/JSON schema.
4. Checks evidence URLs and reduces confidence when links fail.
5. Runs an independent critic over every record.
6. Writes one resumable record per app plus a merged `results.json`.
7. Produces deterministic aggregates and a stratified human-audit queue.
8. Optionally checks whether each app already exists in Composio's toolkit catalog.

## Run locally

```bash
cd research
cp .env.example .env
# Add OPENAI_API_KEY to .env
uv sync --extra dev --extra composio

uv run integration-atlas research --workers 8 --run-id submission
uv run integration-atlas analyze ../data/runs/submission/results.json
uv run integration-atlas verify ../data/runs/submission/results.json --sample 20
uv run pytest
```

The research command is resumable by default. Re-running it keeps completed app records and retries missing ones.

## Optional Composio catalog check

Add `COMPOSIO_API_KEY` to `.env`, then run:

```bash
uv run integration-atlas composio-audit
```

This calls the current Composio Python SDK toolkit catalog and writes `composio-catalog-audit.json`. It is separate from the research verdict because an existing Composio toolkit and the underlying vendor API are different claims.

## Human verification protocol

`verify` selects a deterministic sample that covers categories, access patterns and verdicts, then favors low-confidence records. For each audit item:

- open every first-party source;
- independently record auth, credential access and API breadth;
- mark each field `match`, `corrected`, or `unverifiable`;
- save the correction and reviewer note;
- rerun `analyze` after corrections.

Do not report an overall accuracy percentage until the audit queue has been completed.
