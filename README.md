# App Integration Research Atlas

A complete take-home submission for researching the buildability of 100 requested app integrations.

## Repository map

- `src/` — single-page reviewer case study with findings, workflow, verification and the 100-app matrix (standalone Vite + React app).
- `research/` — Python research agent, schema, critic, analyzer, human-audit sampler and tests.
- `research/apps.csv` — fixed assignment input set.
- `data/runs/` — generated research records and analyses; created when the agent runs.

## Review the case study

```bash
npm install
npm run dev
```

To produce a static production build:

```bash
npm run build
npm run preview
```

## Run the research agent

See [`research/README.md`](research/README.md). The minimal sequence is:

```bash
cd research
cp .env.example .env
uv sync --extra dev
uv run integration-atlas research --workers 8 --run-id submission
uv run integration-atlas verify ../data/runs/submission/results.json --sample 20
```

## Design principles

- First-party evidence before model inference.
- Strict structured output instead of free-form rows.
- Technical availability separated from commercial access.
- Resumable fan-out with one artifact per app.
- Deterministic analysis, transparent confidence and honest failures.
- Human review sampled across categories and risk patterns.

## Current snapshot disclosure

The included page contains a complete 100-app baseline classification and ten manually cross-checked auth claims. The remaining rows are labeled as agent output and intentionally carry lower confidence. Run the agent and complete the generated audit queue before claiming audited accuracy across the full dataset.
