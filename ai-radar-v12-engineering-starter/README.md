# AI Radar V1.2 — engineering starter

**Current milestone: E1 — React homepage componentization (implementation started).**

This is an isolated V1.2 development workspace. It does not modify the existing V1 production website, GitHub repository, or Cloudflare deployment.

## Project layout
- `apps/web`: React, TypeScript and Vite homepage for published staging articles.
- `apps/api`: Cloudflare Worker staging API. Public feed reads stay read-only; knowledge graph, topic documents and knowledge compounding writes require admin authentication or server-side ingest secrets.
- `db/migrations`: draft D1 schema migrations; not applied to production.
- `docs/architecture-overview.md`: architecture, component and data-flow diagrams, with implementation status.
- `docs/stage-1-acceptance.md`: current milestone scope and acceptance checklist.
- `docs/deployment-plan.md`: independent frontend/backend/database release strategy.
- `reference/v12-home-prototype.html`: previously approved single-file visual prototype.

## 知识沉淀 / Knowledge Compounding
The primary navigation is **时间线 / 情报总览 / 知识沉淀 / 知识图谱**. The former **收藏**, **每日关键词** and **专题追踪** boards were removed completely, including their navigation links, components, styles and the article-feed bookmark action.

**知识沉淀** (`/#radar-deposit?panel=study&kind=product`) has exactly **two panels**:

| Panel | Purpose |
|---|---|
| 研究学习 | One AI research workspace with an explicit **产品研究 / 技术研究** two-choice selector (radio group, keyboard accessible). Switching direction keeps each direction's own research history. Every substantive chat turn and report generation runs a real-time web search when configured; the provider returns page full text, which becomes dated, citable research sources. Public URLs and pasted articles remain supported. |
| 知识沉淀 | Searchable archive of reports the user explicitly chose to archive. Filter by product/technology, read structured reports with research sources and citation markers, export Markdown, continue the original conversation or delete the archive. |

**Report workflow:** the generation entry is **below the AI dialog box** (not in the page/session header). Generating calls the model and saves a structured **draft** only. The draft does not appear in 知识沉淀 and does not change archive counts. The report header shows `报告草稿 · 尚未归档` and the action `归档至知识沉淀池`; only clicking it promotes the report to archived, moves it into 知识沉淀 and increments counts. Generated drafts survive switching panels/reloading and are replaced only when a newer draft is generated for the same session; reports already archived remain separate snapshots.

Product research produces a structured **产品研究报告** (positioning, user problems, target users, core features, business model, differentiation, strengths, risks, conclusion, open questions, tags and citations). Technology research produces a structured **技术学习成果** (overview, problem, core idea, principles, key concepts, applications, limitations, misconceptions, takeaways, next questions, tags and citations).

Both panels require the existing admin session (`__Host-radar-kg`, shared with 知识图谱; valid for 8 hours). AI chat and report generation require the live OpenAI-compatible provider configured by `AI_API_KEY` / `AI_BASE_URL` / `AI_MODEL`; demo mode does not fabricate research output.

**Real-time web search / browsing:** set `AI_SEARCH_URL` to the DeepSeek-compatible Search API endpoint (for example `https://aingw.aibee.cn/v1/tools/search`). `AI_SEARCH_API_KEY` is optional and falls back to `AI_API_KEY`. No additional database secret or cookie is needed. The Worker POSTs `{query, count, need_content:true}`; it does not scrape Google itself. **The gateway accepts at most 128 characters in `query`**: AI Radar builds a compact title + final-question query (ignoring pasted background/citations, with previous-question context for tiny follow-ups) and hard-clamps to 128 as a second line of defence. Upstream 400/422, 429, 401/403, timeout and invalid responses map to distinct `webSearch.reason` codes shown in the status strip instead of a generic failure. The provider returns titles, URLs, dates and full-text page extracts, which AI Radar sanitizes/deduplicates, stores as `kr_sources.kind='web'`, and treats as untrusted evidence. The UI reports `实时检索已开启`, then after a turn shows e.g. `已实时检索 5 个网页，新增 5 条来源`; source chips are marked `检索`, answers cite `[S#]`, and reports list each retrieved page with its date. Before report generation another fresh search runs so long conversations still include recent pages. If `AI_SEARCH_URL` is missing, UI says `实时检索未配置` and only user-provided URLs/articles are used. If configured search fails, the chat/report still proceeds with existing evidence and explicitly warns that no fresh search results were used. Local `.dev.vars` already contains the working search configuration; remote Worker must be given `AI_SEARCH_URL` (and optionally `AI_SEARCH_API_KEY`) before deploying this behaviour.

Research data is private and stored in D1 migrations `0015_knowledge_research.sql` (`kr_sessions`, `kr_messages`, `kr_sources`, `kr_reports`), `0016_report_archive_status.sql` (adds `status = draft|archived` and `archived_at`; pre-existing saved reports become archived) and `0017_search_source_metadata.sql` (adds `kr_sources.published_date` for real-time search results). The Worker API lives under `/api/v1/research/*`: capabilities, sessions and message history, source ingestion, draft generation, explicit `POST /reports/:id/archive`, archive search and deletion. `GET /reports` lists archived reports only. Every route is authenticated before D1, URL fetching, search or AI calls. A Pages Function gateway and `_routes.json` entry ship with the frontend. Local Vite proxies `/api/v1/research` and `/api/v1/kg` to `127.0.0.1:8787` while keeping the published feed on the staging reader. The dormant topic-document Worker API remains in the codebase for existing data, but has no UI entry, no local proxy and no route from 知识沉淀.

Key implementation notes and the deployment checklist are in `docs/knowledge-compounding.md`. The local Worker has migrations 0015–0017 applied and live search is enabled locally; **the remote staging D1 has not been migrated or deployed from this workspace**.

## GitHub 榜单监控 / Daily GitHub Leaderboard Monitor
A Cloudflare Worker Cron Trigger runs every 24 hours at **00:00 UTC (08:00 Asia/Shanghai)**. It reads **10 AI-relevant leaderboards**: all-time Star Top 50, all-time Fork Top 30, official GitHub Trending daily/weekly/monthly pages, repositories created in the last 30 days ranked by stars, and the `ai`, `llm`, `ai-agents`, `mcp` topic leaderboards. GitHub has no official Trending API, so those three public pages are parsed; the others use the official REST Search API. See [GitHub榜单监控说明](docs/github-leaderboard-monitor.md) for the full source survey (including Octoverse and third-party rankings) and pipeline.

A keyword/topic prefilter reduces obviously unrelated projects; pending AI-related repos are then classified and summarized by the live model into **concept / technology / product** candidates. Before insertion the monitor checks canonical names and English heads against every existing `kg_entries` row (and already inserted candidates in the same run), so existing entities such as OpenClaw, Agent Skills or AGENTS.md are recorded as `duplicate` and untouched. New entries use the repo's GitHub creation date as `appeared_on`, Chinese two-paragraph summaries, reusable attributes, and an importance score with a Star-based adoption floor. Repos created before 2020 remain outside the timeline scope. `gh_monitor_runs`, `gh_repos`, `gh_monitor_rankings` (migration `0018`) retain full audit/ranking history; pending backlog is bounded per run (default 24 AI triages) and advances daily.

Admin API: `GET /api/v1/github-monitor/status`, `POST /api/v1/github-monitor/run` (`{limit?: 1..60}`), same cookie auth as the knowledge graph. Optional `GITHUB_TOKEN` raises GitHub limits; `GITHUB_MONITOR_MAX_TRIAGE` / `GITHUB_MONITOR_BATCH_SIZE` tune batching. Local verification read 278 ranking rows across 199 unique repositories, inserted seven verified entries (REA, Superpowers, ECC, DeepSeek Harness, Hermes Agent, OpenCode, Firecrawl), skipped three real duplicates and left 118 pending. Remote cron/deploy/migration is not yet applied.

## Knowledge Graph MVP
The navigation item **知识图谱** (`/#radar-knowledge`) opens a CRUD panel whose keyword list is an Airtable-style table (keyword / category / importance / date / attributes / summary, sortable columns, row-level edit/delete). Keywords have one category, an appearance date, an editable **importance weight (1–100)**, a summary, and reusable many-to-many attributes. The database is seeded with **184 entries**: the original 65, 44 recent research keywords for Spatial Intelligence / Enterprise Agents / Knowledge Management (including Martel), and **75 foundational LLM / agent-engineering concepts and products** imported by `0009`–`0012`: RAG, ReAct, Tool Use, Chain-of-Thought, Function Calling, Agent Harness / Harness Engineering, Agent OS / AIOS, Agent Loop, Context Rot, Orchestration patterns, AGENTS.md / ACP / AP2, LangGraph, OpenAI Agents SDK, Google ADK, AWS Strands, Claude Agent SDK, Microsoft Agent Framework, Bedrock AgentCore, Deep Agents, OpenHands, Mem0 and more. All 65 legacy entries were editorially reweighted; **Agent Harness** now has its correct 2025-11-26 origin and weight 98. Curated evidence and source summaries are in `docs/research/2026-12-26-agent-engineering-foundations.md`.

The timeline is a panel inside the app shell (`时间线`, also the default `/` view) and reads names, colours, dates, summaries, importance and chips from `GET /api/v1/kg/entries`. **Importance drives font size**: high-weight keywords are larger and low-weight ones smaller; dense months get wider time slots sized to their packed labels, sparse/empty months compress to a small tick gutter, and tick labels are thinned where crowding would hurt legibility—so names fill the panel first while time stays approximately mapped. Hovering a keyword pauses the timeline, pins an interactive dossier whose `展开词条` button opens the full card, and draws **white dashed lines to every visible keyword sharing at least one attribute**. The bottom month ruler autoplays; its month spacing is content-weighted rather than equidistant (dense months expand, sparse/empty months compress, tick labels thin out when crowded) and can also be dragged like a scrubber (release to resume autoplay); mouse wheel over the ruler jogs by average month width and double-click jumps back to the latest month. The masthead reads **“Key AI names along the timeline.”** with the three category labels and a **“回到当下”** button underneath it; the button reuses the same origin reset as double-click (newest tick anchored right at the present), then autoplay continues forward from there.

**Structured AI generation:** the New Keyword editor has a `✦ AI生成简介` button below the name. It calls admin-protected `POST /api/v1/kg/generate`, which loads the editable structured Skill from `kg_skills` (migration `0013`, seeded `keyword-profile`), invokes an OpenAI-compatible provider, validates the structured result and returns a draft that fills category, date, importance, two-paragraph summary and attributes while leaving every field editable. Gray `正在生成....` feedback appears beside the button during the call. Admins can browse and edit the Skill's role instructions and five per-field guidance texts from `✦ AI Skill`; saving bumps its version and affects the next call. The local preview now runs in **live, web-grounded mode** with the previously supplied aingw credential and model `deepseek-flash` through `https://aingw.aibee.cn/v1`, plus its Search API at `https://aingw.aibee.cn/v1/tools/search`. Before every live profile generation the Worker searches both `<关键词> AI` and the bare keyword, feeds the current evidence into the Skill prompt, and returns dated source links shown under the button. This prevents stale model memory from missing recent AI products such as OpenAI Skydive. If search is unavailable the request fails explicitly and does not fall back to ungrounded output. These settings live only in the git-ignored `apps/api/.dev.vars`; never commit that file.

**Timeline naming convention:** every keyword is English-first and adds Chinese directly after it when an established translation exists — `Ontology本体`, `Knowledge Graph知识图谱`, `RAG检索增强生成`, `AI Agent智能体`. Proper names with no direct Chinese translation remain English-only — `Skydive`, `FlashAttention`, `Cursor`, `o1`. Migration `0014_bilingual_keyword_names.sql` canonicalizes all existing rows without changing their IDs; new manual saves are validated and generated drafts now include a schema-enforced `name` that the UI writes into the name field. The locally saved `skydive` and `antigravity` rows stay lowercase English-only, matching their existing spelling and the rule illustrated by `skydive`. `AI_DEMO_MODE=true` remains an optional offline UI stand-in with only the curated `Mamba` example: any other keyword is refused with `ai_demo_unavailable` and no placeholder text is inserted. Live mode has no demo fallback. See `docs/knowledge-graph.md` for the contract, API and security details. Curated seed data lives in D1 migrations rather than the frontend bundle. See `docs/knowledge-graph.md` for the schema, API, authentication, local Worker setup and remote migration checklist.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
cd apps/web
npm install
npm run dev
```

Build the frontend:

```bash
npm run build
npm run preview
```

The homepage reads the latest 50 published articles from the staging reader. Local Vite dev and preview servers proxy the same read endpoint. The feed supports search and a language filter; article titles link to the original sources. The former bookmark/favorite feature and all three legacy boards are no longer part of the app.

API tests (Node 22.18+ / Node 24, which strip TypeScript natively):

```powershell
cd apps/api
node --test test/*.test.js
```

The knowledge-compounding suite covers URL/private-network safety, readable text extraction, pasted articles, structured chat/report prompts, citation validation, schema-drift repair and authentication. The draft/archive state flow is additionally verified against the local Worker and in the browser.

## Deploy the read-only V1.2 preview

Use a separate Cloudflare Pages Git project for this repository. Set the project root to `ai-radar-v12-engineering-starter/apps/web`, the build command to `npm run build`, the build output directory to `dist`, and `NODE_VERSION` to `22`. Use a branch preview to test the change before merging.

The `functions/api/v1/articles.js` Pages Function serves an upfront fixed staging read endpoint via `GET /api/v1/articles`. This route requires no secrets or D1 binding. Publish through Pages Git integration or Wrangler so that the separate `functions` directory is included in the deployment.

Open the resulting preview URL and search for `Astra`. Verify that the staged article appears and its title opens the original OpenAI post. The preview URL's `/api/v1/articles` should return JSON containing the same article.

## Release policy
- Keep current V1 production unchanged until V1.2 acceptance.
- Develop and preview V1.2 in a separate Cloudflare project and separate staging database.
- Frontend-only changes deploy Pages; API changes deploy Worker; schema changes require a reviewed D1 migration.
- Do not deploy production migrations automatically on frontend pushes.
- Never commit API tokens, passwords, database credentials, or private unpublished notes.
- Implement authentication, server-side authorization, input validation and audit logs before enabling write APIs.

## Current validation note (2026-12-27)
- `apps/api`: `tsc --noEmit` passed; **61/61** tests passed, including knowledge-compounding auth, URL-safety, real-time search normalization/failure handling, 128-character query construction for long iLands-style messages, runtime retrieval-status instructions, truncated-reply retry, canonical citation numbering, structured-output and repair coverage, plus GitHub leaderboard parsing/prefilter/importance/summary sanitization/triage strict-validation/admin-auth tests.
- GitHub monitor live validation: migration 0018 applied locally; a real manual run read all 10 feeds (278 observations / 199 unique repos); three small AI batches inserted seven new timeline entries and correctly skipped three existing entities as duplicates. Monitor tables also contain the original 188 seeded entries untouched; local KG now has 195. The scheduled cron is configured but not deployed remotely.
- `apps/web`: `tsc --noEmit` passed; production Vite build passed (`dist/` generated locally).
- Local preview: migrations `0015`–`0017` applied to the local D1 only. Real-model browser flows for Figma, RAG and MCP completed end-to-end, including URL ingestion, pasted article ingestion, live multi-turn replies and source citations. The redesigned flow was exercised in the browser: exactly two panels, the product/technology 2-choice control (click and keyboard), generation entry physically below the composer, draft creation leaving archive counts unchanged, draft persistence across panel switches, explicit `归档至知识沉淀池` at the report top, archive counts moving from 4 to 5, and 390 px mobile layouts without page overflow.
- Real-time search verification: with local `AI_SEARCH_URL`, `GET /capabilities` reports `webSearch.configured=true`. A live WebAssembly Component Model browser session showed `实时检索已开启` → `正在实时检索网页…` → `已实时检索 5 个网页，新增 5 条来源`; the answer cited `[S1]`–`[S5]` and all five sources were opened as `检索` chips with publication dates where available. Generating the report ran a second search (`已实时检索 6 个网页，新增 5 条来源`), the draft retained 10 sources, 5 were cited in the report body, and source rows showed `实时检索 · YYYY-MM-DD`. PostgreSQL 18 API verification likewise grounded an answer in five current pages and produced a valid cited report. Verification-only sessions/drafts were deleted; the local pool remains at four archived reports.
- Long-question retrieval regression: the real iLands question at 13:11 (490 characters) previously produced a 211-character query and the search gateway returned `400 invalid_request` (“长度不超过 128”); existing non-2xx mapping hid the cause as generic unavailable. The new builder extracts the final questions and produces the 55-character query `iLands Zack Addy 是一个agent吗? 这能体现技术的先进还是说仅仅只是agent生态的实验?`. Live gateway check returned 5 results; a read-only replay of the same iLands history added 3 fresh canonical sources S10–S12 and produced a complete 788-character answer with no unavailable/denial claim. A separate temporary live-Worker session with a 312-character user message returned `webSearch:{status:'ok',resultCount:5,addedCount:5,query:'WebAssembly Component Model 它现在达到 1.0 了吗? 这对浏览器原生支持意味着什么?'}` (57 characters), cited fresh sources and was deleted; pool remains 4.
- Retrieval-awareness and truncation regression (read-only against the real iLands history, so the user session was not modified): a new real search returned five newer pages; with canonical S1–S12 numbering and runtime status repeated after the latest user message, the reply began by confirming the system had completed a new live search, used S1–S12 without the stale “cannot browse” denial, and finished normally at 2,676 characters (the earlier stored reply was truncated at 478). A fresh iLands product-report JSON was also generated through the same provider request and validated by the report parser, with eight in-body source references; 16,000 completion tokens were required because this reasoning model can spend the entire budget before emitting JSON. Temporary verification input/output remained in OS temp only; no iLands archive or report was created by the regression.
- Removed UI checks: the app has no 收藏, 每日关键词 or 专题追踪 entry, component or bookmark action; archived-only data remains in the database.
- Not executed: remote D1 migration, Worker/Pages deployment or production verification. Use the checklist in `docs/knowledge-compounding.md` when releasing.
