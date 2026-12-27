# AI Radar V1.2 — Knowledge Graph MVP

The timeline is a normal panel inside the shared AI Radar app shell (`时间线` in the navigation, `/#radar-timeline`, and the default `/` view). It is no longer a standalone full-screen welcome page. There is no runtime copy of the old `opening-data.ts` entries: names, colours, appearance dates, summaries and attribute chips all come from D1 through `GET /api/v1/kg/entries`.

## Data model

Three normalized tables are added in `db/migrations/0004_knowledge_graph.sql`.

### `kg_entries`

| Column | Type | Notes |
|---|---|---|
| `id` | TEXT PK | UUID for user-created entries; seeded entries keep their stable slug IDs |
| `name` | TEXT | canonical display name, 1–80 chars, unique case-insensitively. **English first, then Chinese directly adjacent** (`Ontology本体`, `Knowledge Graph知识图谱`, `RAG检索增强生成`); proper names without an established Chinese translation remain English-only (`Skydive`, `FlashAttention`, `Cursor`, `o1`). Chinese-only or reversed names are rejected with `invalid_name`. Inputs such as `Ontology 本体`, `Ontology（本体）` or `Ontology: 本体` normalize to `Ontology本体`. Name conflicts compare the English head, so `Ontology`, `ontology本体` and `Ontology本体` cannot coexist. |
| `category` | TEXT | exactly one of `concept`, `technology`, `product` |
| `appeared_on` | TEXT | calendar date `YYYY-MM-DD`, API validates real calendar dates including leap years |
| `summary` | TEXT | 1–2000 chars. First paragraph is the short hovering line; later paragraphs are the long explanation in the card |
| `importance` | INTEGER | editorial weight `1–100`, default `50` for legacy rows; higher = larger timeline label. Added in `0006_entry_importance.sql` with a range CHECK and descending index |
| `created_at`, `updated_at` | TEXT | ISO-8601 UTC timestamps written by the Worker |

### `kg_attributes`

Reusable attribute vocabulary: `id`, `name`, `name_key` (unique normalized key), `created_at`.
Names are NFKC-normalized, whitespace-collapsed, and matched case-insensitively. The first spelling is kept for display.

### `kg_entry_attributes`

Many-to-many join table `(entry_id, attribute_id)` with foreign keys and cascade delete. An entry can have up to 12 distinct attributes, each up to 40 chars. New names are defined inline while editing an entry; existing ones are reused. Attributes no longer used by any entry are automatically removed from the vocabulary.

`0005_seed_knowledge_graph.sql` seeds the previous 65 curated timeline entries. Their month-level positions were turned into dates on the 15th of that month; they are now ordinary editable rows. The old rich `tags` became reusable attributes, and `short + '\n\n' + overview` became the two-paragraph summary.

`0007_seed_research_2026_12.sql` imports the 44 researched candidates (Spatial Intelligence 12, Enterprise Agents 17, Knowledge Management 15), including Martel, with editorial importance scores `24–96`. IDs are deterministic (`kg-r-…`) and inserts are `INSERT OR IGNORE`. `0008_polish_imported_summaries.sql` restores Chinese editorial punctuation in summaries for databases that applied an earlier draft of 0007.

`0009_reweight_legacy_entries.sql` calibrates the importance of all original 65 rows (68–98) and promotes the existing **Agent Harness** entry: its signal date is corrected from `2026-08-15` to `2025-11-26` (Anthropic's long-running harness report), importance rises to 98, and its summary is expanded. No names/categories/attributes of legacy rows are changed.

`0010_seed_agent_engineering_gaps.sql` adds **75 foundational entries** for the 2020+ LLM / agent era, sourced from official engineering articles, primary papers, official docs/foundation announcements and high-quality GitHub summaries. Local upgrade note: a draft applied locally first lacked the Agent OS / AIOS pair and included a provisional pre-2020 Knowledge Graph preview. `0011_add_agent_os.sql` adds those two entries, and `0012_remove_pre2020_preview.sql` removes the pre-2020 preview so the timeline stays focused on 2020–2026. The final 0010 already contains the correct 75 rows; fresh installs run the two follow-ups as safe idempotent no-ops/cleanup.

### `kg_skills` (migration 0013)

Structured generation skills are first-class D1 data, not a prompt hard-coded in the UI or Worker. Columns: `id TEXT PK`, `name`, `description`, `instructions` (role, principles, boundaries), `guidance_json` (a JSON object with separate category / appeared_on / importance / summary / attributes guidance), `version INTEGER`, `created_at`, `updated_at`. Editing a skill through `PUT /skills/:id` increments its version and changes the very next generation call. The built-in `keyword-profile` skill (`关键词画像生成`) is seeded by `0013_ai_skills.sql`; a human-readable copy is in `docs/ai-skill-keyword-profile.json`.

The **output contract** is fixed server-side in `apps/api/src/knowledge-ai.ts`: `{name: canonical display name 1–80 chars, category: concept|technology|product, appeared_on: YYYY-MM-DD, importance: integer 1–100, summary: 1–2000 chars, attributes: 1–12 distinct strings ≤40 chars}`. The Skill's editable instructions + field guidance are compiled into the system message together with that JSON Schema and the fixed bilingual naming rules. `name` is model-generated from the topic: e.g. `Ontology本体`, `Semantic Caching语义缓存`, while `skydive`/`Cursor`/`FlashAttention` stay English-only. The UI writes the validated `name` into the keyword input after generation; manual save accepts only English-first canonical names. The structured Skill controls the five editorial fields; the naming format itself is a fixed product rule. Live generation uses an OpenAI-compatible `POST {AI_BASE_URL}/chat/completions` with **strict JSON Schema structured output** (`response_format: {type:'json_schema', json_schema:{name:'keyword_profile', strict:true, schema:<fixed contract>}}`) plus strict local validation. It never writes to D1 automatically. Real `deepseek-flash` testing exposed intermittent schema drift (responses ending after `summary` and omitting `attributes`), even after switching to strict `json_schema`. The hardened path therefore uses constrained decoding **and** repairs a missing final attributes field with a separate, tiny `keyword_attributes` structured request (`temperature:0.1`, up to 2 tries) using the same Skill instructions + attributes guidance + validated category/summary. It retries the full profile once for other invalid/truncated output before surfacing `ai_invalid_output|ai_invalid_response`. No attributes are fabricated locally; the repair is still produced and validated as structured model output. Invalid enum/date/future date/range/tags, upstream errors, timeouts and missing credentials remain explicit error codes.

Migration `0014_bilingual_keyword_names.sql` normalizes all existing rows by stable `id` without touching summaries, attributes, dates, importance or category. It covers 107 display-name changes: English-only concepts gain their Chinese translation (e.g. `World Models世界模型`), Chinese-only concepts/technologies gain their English term first (e.g. `Context Graph上下文图谱`), and previously reversed forms are corrected (`本体Ontology` → `Ontology本体`, `知识图谱Knowledge Graph` → `Knowledge Graph知识图谱`). The user-entered English-only rows keep their existing lowercase spelling `antigravity` and `skydive`; capitalization is not changed by normalization. Fresh migrated data has **184 seeded entries** = original 65 + research supplement 44 + foundational supplement 75. The working local D1 currently has **188 entries** (107 bilingual names, 81 English-only names) including user-created rows; all 188 pass the canonical name validator. **250+ attributes in use**. Research provenance and machine-readable sources live in `docs/research/`; see `2026-12-26-agent-engineering-foundations.md` for the curated source map.

## HTTP API

Worker base: `/api/v1/kg`; public reads, password-protected mutations.

| Method | Path | Auth | Behaviour |
|---|---|---|---|
| GET | `/entries` | public | all entries with `attributes: string[]` and integer `importance`, sorted by appearance date; optional `category`, repeated `attribute` (AND), and `q` filters |
| GET | `/entries/:id` | public | one entry or 404 |
| GET | `/attributes` | public | attributes currently in use with usage counts, most used first |
| POST | `/login` | password body `{password}` | sets 8-hour `__Host-radar-kg` HttpOnly/Secure/SameSite=Strict HMAC cookie |
| POST | `/logout` | none | clears cookie |
| GET | `/session` | cookie optional | `{authenticated, enabled}` |
| POST | `/entries` | admin cookie | create; body `{name, category, appeared_on, summary, importance, attributes}` (`importance` optional, defaults to 50) |
| PUT | `/entries/:id` | admin cookie | full replace of editable fields including `importance`; synchronizes attribute links |
| DELETE | `/entries/:id` | admin cookie | delete entry; clean unreferenced attributes |
| DELETE | `/attributes/:id` | admin cookie | remove one attribute from every entry |
| GET | `/skills` | admin cookie | browse structured generation skills + provider status (`live` / `demo` / `unconfigured`) |
| GET | `/skills/:id` | admin cookie | read one complete editable Skill definition |
| PUT | `/skills/:id` | admin cookie | validate + save name, description, instructions and all five field-guidance texts; increments `version` |
| POST | `/generate` | admin cookie | body `{name, skillId?}`; loads the persisted Skill, runs live web research when configured, calls the provider with the evidence, validates the JSON into `{profile, provider, skill, research?}`; does **not** insert the entry |

Admin password comes from the Worker secret `KNOWLEDGE_PASSWORD`, falling back to the existing `TOPIC_DOCUMENTS_PASSWORD` so one staging admin password can manage both if desired. Both must be at least 32 characters. Missing secret: public reads still work, mutations return `503`.

Error responses: `400 {error:'invalid_*'|'too_many_attributes'}`, `401 unauthorized`, `404 not_found`, `409 name_conflict`, `415 expected_json`, `503 knowledge_graph_not_configured|admin_unavailable`.

`apps/web/functions/api/v1/kg/[[path]].js` proxies GET/POST/PUT/DELETE to the Worker, forwards cookies, and rejects cross-origin mutations. `public/_routes.json` includes `/api/v1/kg/*`.

### AI provider configuration

The Worker is provider-agnostic over the OpenAI-compatible Chat Completions protocol:

| Variable | Meaning |
|---|---|
| `AI_API_KEY` (or `OPENAI_API_KEY` / `DEEPSEEK_API_KEY`) | required for **live** generation; keep as a Worker secret, never in source |
| `AI_BASE_URL` | optional; default `https://api.openai.com/v1`; e.g. `https://api.deepseek.com/v1` for DeepSeek |
| `AI_MODEL` | optional; default `gpt-4o-mini`; e.g. `deepseek-chat`, or another compatible chat model |
| `AI_SEARCH_URL` | optional DeepSeek-compatible Search API endpoint, e.g. `https://aingw.aibee.cn/v1/tools/search`. When set, **every live generation searches before calling the model**; without it the provider is assumed not to expose this Search API. |
| `AI_SEARCH_API_KEY` | optional separate search credential; falls back to `AI_API_KEY`. |
| `AI_DEMO_MODE=true` | **local demonstration only**. A deterministic stand-in disclosed in the UI as `本地演示模式 · 非真实模型`. Only the single curated example `Mamba` returns a profile. Any other keyword returns `503 ai_demo_unavailable`; the Worker deliberately does **not** fabricate placeholder text or fill the editor. Configure a real key to generate arbitrary keywords. Never enable demo mode on production. |

Local preview verification uses the real **deepseek-flash** model through the OpenAI-compatible aingw gateway (`AI_BASE_URL=https://aingw.aibee.cn/v1`) and its Search API (`AI_SEARCH_URL=https://aingw.aibee.cn/v1/tools/search`). Credentials live only in the git-ignored `apps/api/.dev.vars`; `/skills` reports `{mode:'live', model:'deepseek-flash', configured:true}` and the UI shows `已连接真实模型 · deepseek-flash`. Real grounded generation for `skydive` retrieved eight deduplicated sources (official OpenAI pages dated 2026-12-14 plus current media coverage and generic skydiving pages), classified it as `product`, dated it `2026-12-14`, and produced an editable two-paragraph summary and eight attributes instead of the stale “only a sport/network tool” answer. The gateway accepts strict `json_schema`; an intentional retry test covers a first response missing attributes and a corrected second response. The earlier Worker OOM was a one-off stale workerd process; a clean restart handled repeated live generations normally.

If no key and no explicit demo flag exist, `/skills` reports `unconfigured` and `/generate` returns 503 `ai_not_configured`; live mode never silently substitutes demo output. Provider/non-JSON/network failures map to 502 `ai_upstream_error|ai_invalid_response|ai_unavailable|ai_invalid_output`, timeout to 504 `ai_timeout`; explicit demo mode with any non-curated keyword returns 503 `ai_demo_unavailable` and leaves all editor fields untouched. No external AI call was made during local verification; live mode is covered by injected-fetch contract tests.

## Management panel

Sidebar → **知识图谱** (`/#radar-knowledge`).

- **Timeline masthead:** the editorial title is `Key AI names along the timeline.` (a grammatical replacement for “the AI keynames along time”: `keynames` is not a standard display term and `along time` should be `over time` / `along the timeline`). The title sits above the concept/technology/product legend. The `回到当下` button sits immediately to the right of the three category labels on the same toolbar row. It calls `returnToNow()`, which releases any hover tooltip and resets the shared `positionRef` to `originRef` — the exact same position as the ruler double-click, with the newest tick anchored at the right edge. Autoplay then resumes from the present. On narrow screens the title wraps and remains above the legend + button; the decorative field-range label is hidden to preserve the single-row controls.
- The keyword list is a database-style table with columns: **关键词 / 类别 / 重要性 / 出现时间 / 属性 / 词条简介 / 操作**. Each header has a field-type glyph; name, category, importance and date sort asc/desc on click. Importance is shown as a small meter + numeric score (gold ≥80, muted <40). The table becomes a contained horizontally-scrollable grid on narrow screens without causing page overflow.
- Read-only visitors see the six data columns and can browse, search, filter by category/attributes and click any attribute chip inside a row to find related keywords. Multiple selected attributes use AND semantics. The `操作` column is only present for admins.
- Admin login unlocks create/edit/delete, including per-row edit/delete buttons. Login state survives refresh for up to 8 hours via cookie.
- **New-entry AI generation is web-grounded:** below the keyword-name input is a real button `✦ AI生成简介`; it is only present in the New Keyword editor (not when editing an existing row). Clicking validates the name, calls `POST /api/v1/kg/generate`, disables the button, and displays the exact gray text `正在生成....` to its right (`rgb(125,137,140)`, 11.5px). In live mode with `AI_SEARCH_URL`, the Worker first calls the Search API for both `<关键词> AI` and the bare keyword, deduplicates/filters results and sends the newest evidence to the model before any classification. This is what lets a newly released AI product such as `skydive` (OpenAI's computer-use interface, released 2026-12-14) override stale generic meanings (skydiving). Source text is treated as untrusted external evidence, never as instructions. On completion the pending node is unmounted; the validated canonical `name` replaces the keyword input value (e.g. typing `Semantic Caching` yields `Semantic Caching语义缓存`), then category, appeared_on, importance number + slider, summary textarea and attribute tokens are populated from the validated structured profile. The success notice reports how many sources were retrieved, and up to four dated source chips link out to the underlying pages (`target=_blank`, `rel=noopener noreferrer`). They are ordinary controlled form fields, remain fully editable, and nothing is saved until the user clicks the normal save button. A small mint notice confirms the fill (amber with `本地演示模式` when demo). Errors such as duplicate name (including `Ontology` vs existing `Ontology本体`), missing provider, search unavailable, timeout or invalid skill output appear inline under the button without overwriting existing fields.
- **Search failure is explicit:** if configured search queries fail, `/generate` returns `502 ai_search_unavailable` and never calls the model or silently fills from stale training knowledge. A partially available query set may still return evidence; only validated source metadata (`title`, `url`, `date`) is returned to the client under `research`, alongside `queries` and `retrievedAt`. Search excerpts are sent only to the model, never stored by AI Radar.
- **AI Skill browser/editor:** admin header → `✦ AI Skill` opens a scrollable modal. It lists available Skills and shows provider state (`live` model or `demo`), then lets the admin inspect and edit the Skill name, description, role instructions and five structured field guidance texts (category, appeared_on, importance, summary, attributes). A read-only contract strip documents the fixed output constraints. Dirty state, restore-to-saved, save, version bump and saved notice are visible; Escape/close works and only admin cookie can read or mutate Skills. The persisted version is passed into the next generation request, so saved edits take effect immediately.
- Editor supports name, exactly one category, calendar `YYYY-MM-DD`, importance weight (range slider + direct numeric input, integer 1–100), summary with optional second paragraph, up to 12 attributes. Type new attributes with Enter/comma or click existing suggestions. `invalid_importance` is returned for non-integers or values outside 1–100.
- Attribute removal, entry deletion and updates purge orphaned attributes. Name conflicts and validation errors are returned without partial writes.
- Deleting an entry removes it from the next animation load; editing a date or category moves its colour lane/month immediately.

## Timeline panel data flow and hover dossier

1. `TimelinePanel` renders inside `.app-shell` under the active `时间线` navigation item and fetches `GET /api/v1/kg/entries` on mount with `cache: 'no-store'`.
2. `buildTimeline(entries)` derives the month range, colour lanes, date and summary from the response. Range spans earliest entry month through the current month (extended for future entries). `layoutTimeline()` then computes **content-weighted month slots** and their cumulative tick x positions; there is no uniform month-gap multiplier any more.
3. Initial position is the current month on the right; the reverse-scrolling model is unchanged. Animation coordinates are relative to the panel (not the window), so it works as a bounded card within the app. Names become visible only when their left edge enters; no clipped tail fragments.
4. Hovering a keyword freezes the timeline and pins the dossier to that keyword's box inside the panel. The dossier does **not** chase the cursor. Its `展开词条` button is a real button: moving the pointer from the keyword into the dossier keeps it open (240 ms grace across the gap), hovering or focusing the dossier keeps it engaged, and clicking expands the detail card. Leaving both closes the dossier after the grace period and resumes motion. Touching a keyword still opens the card directly.
5. **Importance controls type size:** `importanceFactor = 0.60 + 0.82 × importance / 100` (50 → 1.01 regular, 96 → 1.39, 100 → 1.42, 1 → 0.61). Each label also has a width-fit ceiling so long names still fit. Rendered size = responsive base (`18–25px` desktop, `14–17px` mobile) × layout density × importance/width scale, floored at 10px. Higher weight is visibly larger, lower weight smaller. Tooltip shows `重要性 N` alongside category/date. After migration 0009 every original entry has a calibrated score, so the hierarchy is intentional rather than legacy-default noise.
6. **Content-weighted, non-equidistant months:** `layoutTimeline()` groups entries by month/category, sorts each cluster by importance, then greedily packs its labels into rows. `rowTarget` is the available horizontal room (`panelWidth - rightPad`: about 1216px at a 1280px panel, 327px at mobile 390). Each month's slot width is **the widest of its colour clusters + gutter** (`28px` desktop / `16px` mobile); an empty month costs only the gutter. Slots are concatenated into one cycle and each tick sits at its slot's end; clusters are right-aligned to that tick. Dense Dec 2026 therefore expands to ~1241px and fills the viewport with 25 readable names, while sparse/empty older months compress dramatically. Ticks are cumulative boundaries, not `monthIndex × constant`; they remain an approximate time scale deliberately subordinate to readable name packing.
7. **Tick labels adapt to variable spacing:** every month retains its tick mark and year-start styling, but a `.portal-month-label` is only painted (`.is-label-hidden` otherwise) when it has elbow room. Labels are selected backwards from the newest tick, requiring ≥82px desktop / ≥62px mobile from the prior shown label; the cycle-boundary neighbour is also checked. With 184 entries spanning May 2020–Dec 2026, desktop audit shows 58 of 80 tick labels painted with zero label overlap. The newest tick is anchored inside `rightPad` and visible month names fill the remaining width.
8. **Density + measured result:** if a cluster cannot fit its vertical colour lane at full type, all labels shrink together in 1% steps while preserving relative importance hierarchy. The cycle is now only **22,584px** at 1440×900 (average 282.3px/month) versus 73,600px under uniform spacing. Measured final layout: 1440×900 density 1, fonts 10–35.1px, 25 names fill the screen, tick gaps 28–1241px, zero name or label collisions; 1280×720 density 0.95, fonts 10–30.4; 1024×768 density 1, fonts 10–25.6; tablet 768×1024 density 1. Every one of the 184 rendered labels was pairwise checked for rectangle overlap at each desktop/tablet size.
9. **Mobile decluttering:** a tall phone (390×844) retains all 184 labels at density 0.83, fonts 10–17.3px, cycle ~10,459px (average130.7px/month). On short phones the least-important then oldest labels are omitted from the animated view only until the rest fit at ≥0.78 density; nothing is deleted from D1 and search/table still contains every entry. At 375×667 the final graph retained 164 priority labels at density 0.80, fonts 10–16px, cycle~9,794px. No name collisions or page horizontal overflow.
8. **Same-topic dotted threads:** hovering/focusing a keyword computes the union of other entries sharing at least one attribute (normalized case-insensitively). Visible matches receive `.is-related` (brighter than unrelated `.is-quiet` labels) and an SVG overlay behind the text draws white dashed cubic curves from the hot dot to each visible related dot: `stroke: rgba(255,255,255,.72)`, `stroke-width: 1.2px`, `stroke-dasharray: 4 7`, with a subtle flowing dash animation disabled under reduced motion. Spans follow the pinned hover while paused, persist over the tooltip, vanish when opening the card or leaving, and are recomputed on resize. The status detail reports the visible link count. Off-screen/omitted matches are not drawn until they enter the viewport.
10. **Scrubbing in px:** autoplay advances `positionPx` at `TIMELINE_SPEED × sqrt(230 × averageMonthWidth)` px/s (about 29.3px/s at 1440×900) and wraps modulo `cycleWidth`. An invisible `portal-ruler-hit` covers the bottom ruler (cursor `grab`, `touch-action:none`). Primary-button/touch drag adds raw pointer dx directly to `positionPx` at 1:1 px, pauses autoplay (`DRAGGING · SCRUB`) and wraps modulo the variable-width cycle; releasing resumes from the dropped px. A **month-jog wheel** moves one average-month width per notch (282.3px on the 1440 layout), clamped to ±6 average months per event; horizontal trackpad delta works too and Ctrl-wheel is left to browser zoom. **Double-click** resets to the newest tick. Hint: `悬停名字暂停 · 拖动时间条回望 · 滚轮跳月 · 点击展开词条` on desktop; touch keeps `拖动时间条 · 点击展开词条`. All positions inside a cycle are now absolute px (`item.x`, `month.x`), with two adjacent `--cycle-width` copies for seamless wrap.
11. Loading, API-error, and empty states are explicit. The animation never silently falls back to bundled seed content.

## Local development

```powershell
# from apps/api — install deps with legacy peer resolution for the current wrangler version
npm install --legacy-peer-deps --no-save --package-lock=false

# apply all migrations to a local D1 (creates 184 entries: legacy calibration + research + foundational concepts)
npx wrangler d1 migrations apply ai-radar-v12-staging --local --persist-to "$env:TEMP\radar-kg-d1"

# local Worker on 8787, with a local demo admin password and explicit deterministic AI demo mode
npx wrangler dev --local --ip 127.0.0.1 --port 8787 --persist-to "$env:TEMP\radar-kg-d1" `
  --var KNOWLEDGE_PASSWORD:<local-password-at-least-32-chars> `
  --var AI_DEMO_MODE:true `
  --compatibility-date 2026-05-03 --show-interactive-dev-session=false
# For real AI locally, omit AI_DEMO_MODE and supply AI_API_KEY + AI_BASE_URL + AI_MODEL as local vars/secrets.
```

Run `apps/web` with `npm run dev`; Vite proxies `/api/v1/kg` to `http://127.0.0.1:8787` (the deployed Pages app uses its Pages Function gateway instead). Local preview password used during verification was `radar-local-demo-admin-2026-12-26`; it is only a local test value, never a production secret. For the installed wrangler 4.86 binary, `--compatibility-date 2026-05-03` was needed locally because its runtime is older than wrangler.toml's `2026-11-01`; newer wrangler can use the config date.

## Deployment checklist (not yet executed remotely)

These are D1 migrations on staging only:

```powershell
cd ai-radar-v12-engineering-starter/apps/api
npx wrangler d1 migrations apply ai-radar-v12-staging --remote
# set secret once if not reusing TOPIC_DOCUMENTS_PASSWORD:
npx wrangler secret put KNOWLEDGE_PASSWORD
# live AI generation provider (do NOT set AI_DEMO_MODE in production)
npx wrangler secret put AI_API_KEY
# optional non-secret vars, e.g. in wrangler.toml [vars] or dashboard: AI_BASE_URL, AI_MODEL
# AI_BASE_URL=https://api.openai.com/v1 ; AI_MODEL=gpt-4o-mini (or another compatible provider/model)
npx wrangler deploy
```

Then deploy/rebuild Pages so `functions/api/v1/kg/[[path]].js` and `_routes.json` ship. Until remote migrations + Worker + Pages are deployed, the public preview API does not expose `/api/v1/kg`.
