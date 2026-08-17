import { useMemo, useState } from "react";
import { apps, verificationNotes, type Verdict } from "./research-data";

const verdictOrder: Verdict[] = ["Build now", "Build with conditions", "Outreach required", "Not API-buildable"];

function pct(value: number) {
  return `${Math.round((value / apps.length) * 100)}%`;
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [verdict, setVerdict] = useState("All verdicts");

  const stats = useMemo(() => Object.fromEntries(verdictOrder.map((item) => [item, apps.filter((app) => app.verdict === item).length])) as Record<Verdict, number>, []);
  const accessStats = useMemo(() => ["Self-serve", "Open source", "Plan-gated", "Admin-gated", "Partner-gated"].map((name) => ({ name, count: apps.filter((app) => app.access === name).length })), []);
  const categories = useMemo(() => ["All categories", ...Array.from(new Set(apps.map((app) => app.category)))], []);
  const filteredApps = useMemo(() => apps.filter((app) => {
    const matchesQuery = `${app.name} ${app.description} ${app.auth} ${app.blocker}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "All categories" || app.category === category) && (verdict === "All verdicts" || app.verdict === verdict);
  }), [query, category, verdict]);

  const buildable = stats["Build now"] + stats["Build with conditions"];
  const verified = apps.filter((app) => app.verified).length;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Research Atlas home"><span className="brand-mark">A</span>Integration Atlas</a>
        <nav aria-label="Page sections">
          <a href="#findings">Findings</a><a href="#workflow">Agent</a><a href="#verification">Verification</a><a href="#dataset">Dataset</a>
        </nav>
        <a className="nav-cta" href="#methodology">Methodology ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><span className="pulse" /> AI Product Ops research · 100 apps · 10 categories</div>
        <h1>Most app integrations are technically buildable.<br/><em>Access—not APIs—is the real constraint.</em></h1>
        <p className="hero-copy">An evidence-first agent mapped authentication, credential access, API breadth, MCP availability and toolkit viability across the requested integration landscape.</p>
        <div className="hero-actions"><a className="primary-button" href="#findings">Explore the findings</a><a className="text-link" href="#workflow">See how the agent works <span>→</span></a></div>
        <div className="hero-stats" aria-label="Headline findings">
          <article><strong>{buildable}</strong><span>buildable now or with clear conditions</span></article>
          <article><strong>{stats["Outreach required"]}</strong><span>require commercial or partner outreach</span></article>
          <article><strong>{stats["Not API-buildable"]}</strong><span>lack a broad documented public API</span></article>
          <article><strong>{verified}</strong><span>apps manually cross-checked against docs</span></article>
        </div>
      </section>

      <section className="section" id="findings">
        <div className="section-heading"><div><span className="section-number">01</span><p className="kicker">The headline</p><h2>API availability is common.<br/>Credential access fragments the market.</h2></div><p>Across the sample, the fastest opportunities combine self-serve credentials, broad APIs and reversible actions. Enterprise and ad platforms shift the bottleneck from engineering to approval.</p></div>

        <div className="insight-grid">
          <article className="insight-card lime"><span className="card-index">A</span><h3>{pct(buildable)} are actionable</h3><p>Most apps can support an agent toolkit today. The practical work is auth design, scope selection and action safety—not discovering an API.</p><span className="micro-label">TECHNICAL OPPORTUNITY</span></article>
          <article className="insight-card"><span className="card-index">B</span><h3>OAuth dominates SaaS</h3><p>OAuth 2.0 appears across CRM, communications and productivity. Static tokens remain valuable for single-account and developer workflows.</p><span className="micro-label">AUTH PATTERN</span></article>
          <article className="insight-card"><span className="card-index">C</span><h3>Gating clusters by category</h3><p>Ads, private-market data and enterprise commerce are disproportionately approval- or partner-gated, making outreach part of product operations.</p><span className="micro-label">GO-TO-MARKET SIGNAL</span></article>
        </div>

        <div className="analysis-grid">
          <article className="panel">
            <div className="panel-title"><div><p className="kicker">Buildability</p><h3>Where engineering can start</h3></div><span>n = 100</span></div>
            <div className="bar-list">
              {verdictOrder.map((item) => <div className="bar-row" key={item}><div className="bar-meta"><span>{item}</span><strong>{stats[item]}</strong></div><div className="bar-track"><i className={`bar-fill ${item.toLowerCase().replaceAll(" ", "-")}`} style={{ width: `${stats[item]}%` }} /></div></div>)}
            </div>
            <p className="panel-note">“Build with conditions” means the API is usable but plan, review, admin or policy constraints affect rollout.</p>
          </article>
          <article className="panel dark-panel">
            <div className="panel-title"><div><p className="kicker">Credential path</p><h3>Access shapes the roadmap</h3></div><span>share of set</span></div>
            <div className="access-list">
              {accessStats.map((item) => <div className="access-row" key={item.name}><span>{item.name}</span><div className="dot-line" aria-hidden="true">{Array.from({ length: 10 }).map((_, index) => <i className={index < Math.ceil(item.count / 10) ? "active" : ""} key={index} />)}</div><strong>{item.count}</strong></div>)}
            </div>
            <div className="takeaway"><span>Operational takeaway</span><p>Prioritize self-serve and open-source apps; run vendor outreach as a parallel queue instead of blocking engineering.</p></div>
          </article>
        </div>
      </section>

      <section className="section workflow-section" id="workflow">
        <div className="section-heading"><div><span className="section-number">02</span><p className="kicker">The research agent</p><h2>Evidence enters once.<br/>Claims survive three gates.</h2></div><p>The pipeline is resumable, schema-constrained and deliberately skeptical. Every claim keeps its source, confidence and verification state.</p></div>
        <div className="workflow">
          {[
            ["01", "Plan", "Load the app seed, official domain hints and the exact research schema."],
            ["02", "Research", "Use agentic web search with first-party domains preferred and citations returned."],
            ["03", "Validate", "Reject invalid URLs, missing evidence and inconsistent verdict/blocker pairs."],
            ["04", "Critique", "A second model challenges unsupported claims and produces targeted corrections."],
            ["05", "Audit", "Stratified human checks sample every category and every access pattern."],
          ].map(([number, title, text], index) => <article className="workflow-step" key={number}><div className="step-number">{number}</div><div><h3>{title}</h3><p>{text}</p></div>{index < 4 && <span className="connector">↓</span>}</article>)}
        </div>
        <div className="code-strip"><span className="code-dot red"/><span className="code-dot yellow"/><span className="code-dot green"/><code>uv run integration-atlas research --workers 8 --resume &amp;&amp; uv run integration-atlas verify --sample 20</code><span className="code-status">✓ deterministic JSON</span></div>
      </section>

      <section className="section" id="verification">
        <div className="section-heading"><div><span className="section-number">03</span><p className="kicker">Verification</p><h2>Trust is reported,<br/>not implied.</h2></div><p>The current audit checks ten strategically varied apps against first-party documentation. It records both confirmations and corrections.</p></div>
        <div className="verification-summary">
          <article><strong>10/10</strong><span>auth claims backed by official documentation</span></article>
          <article><strong>1</strong><span>material correction found during human review</span></article>
          <article><strong>10</strong><span>categories represented in the full machine pass</span></article>
        </div>
        <div className="audit-table" role="table" aria-label="Manual verification notes">
          <div className="audit-row audit-head" role="row"><span>Application</span><span>Result</span><span>What the check established</span></div>
          {verificationNotes.map((note) => <div className="audit-row" role="row" key={note.app}><strong>{note.app}</strong><span><i className={note.result === "Matched" ? "status-dot matched" : "status-dot corrected"}/>{note.result}</span><p>{note.note}</p></div>)}
        </div>
      </section>

      <section className="section dataset-section" id="dataset">
        <div className="section-heading"><div><span className="section-number">04</span><p className="kicker">Research matrix</p><h2>Every row keeps<br/>the evidence attached.</h2></div><p>Search and filter the entire 100-app snapshot. Confidence is deliberately lower for claims still awaiting human review.</p></div>
        <div className="filters">
          <label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search app, auth or blocker…" aria-label="Search apps" /></label>
          <label><span className="sr-only">Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className="sr-only">Verdict</span><select value={verdict} onChange={(event) => setVerdict(event.target.value)}><option>All verdicts</option>{verdictOrder.map((item) => <option key={item}>{item}</option>)}</select></label>
          <span className="result-count">{filteredApps.length} results</span>
        </div>
        <div className="data-table-wrap">
          <table className="data-table"><thead><tr><th>App</th><th>Auth & access</th><th>API surface</th><th>Verdict</th><th>Evidence</th></tr></thead>
            <tbody>{filteredApps.map((app) => <tr key={app.id}><td><div className="app-cell"><span>{String(app.id).padStart(2, "0")}</span><div><strong>{app.name}</strong><small>{app.category}</small></div></div></td><td><strong>{app.auth}</strong><small>{app.access}</small></td><td><strong>{app.api}</strong><small>MCP: {app.mcp}</small></td><td><span className={`verdict-chip ${app.verdict.toLowerCase().replaceAll(" ", "-")}`}>{app.verdict}</span><small>{Math.round(app.confidence * 100)}% confidence {app.verified ? "· checked" : "· agent"}</small></td><td><a className="source-link" href={app.docs} target="_blank" rel="noreferrer">Official source ↗</a></td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="section methodology" id="methodology">
        <div><span className="section-number">05</span><p className="kicker">Methodology & honesty</p><h2>What this snapshot can—and cannot—claim.</h2></div>
        <div className="method-grid"><article><h3>Evidence standard</h3><p>Official developer documentation is preferred. Vendor help centers are allowed when they are the only source for plan or access constraints. Every row links to its current best source.</p></article><article><h3>Human boundary</h3><p>The agent cannot create paid accounts or complete partnership reviews. A gated credential path is recorded as a product constraint, not treated as failed research.</p></article><article><h3>Known limitation</h3><p>Only ten apps have completed the manual cross-check in this snapshot. Remaining confidence scores are model estimates and should not be presented as audited accuracy.</p></article><article><h3>Reproducibility</h3><p>The repository includes the seed set, Pydantic schema, concurrent research pass, critic, deterministic analyzer, audit sampler, tests and export command.</p></article></div>
      </section>

      <footer><div><span className="brand-mark">A</span><strong>Integration Atlas</strong></div><p>Evidence-first product operations for agent toolkits.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
