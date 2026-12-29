# GitHub 榜单监控 · GitHub Leaderboard Monitor

系统每天自动读取 GitHub 榜单，先用规则筛出可能的 AI 项目，再由真实模型判断它是否属于 AI 概念、技术或产品，生成结构化词条；写入前经过多重查重，只有新的 AI 词条才会进入时间线知识图谱。

## 1. GitHub 有哪些榜单，哪些被自动监控

GitHub 没有统一的一个“总榜”，常见来源可以分成四类：

| 类型 | 来源/例子 | 特点 | 本系统 |
|---|---|---|---|
| 官方 Trending | `github.com/trending?since=daily\|weekly\|monthly` | 按近期 Star 增长速度推荐；官方网页展示，**没有官方 Trending API**，只能解析 HTML | 监控日榜、周榜、月榜 |
| REST Search · 总榜/分榜 | `GET /search/repositories` 配合 `sort=stars\|forks` | 官方 API，最多返回 1000 条，可按语言、创建时间、topic 过滤 | 全站 Star 总榜 Top 50、全站 Fork 榜 Top 30 |
| REST Search · 新星榜 | `created:>=近30天 stars:>=50 sort=stars` | 用官方 API 近似“近期崛起的新项目”，比 Trending HTML 更稳定 | 近 30 天新星榜 Top 30 |
| REST Search · 主题榜 | `topic:ai`、`topic:llm`、`topic:ai-agents`、`topic:mcp` | 仓库自报 topics，覆盖垂直 AI 生态 | 四个主题高星榜各 Top 30 |
| 年度报告 | GitHub Octoverse、Octoverse 最快增长开源项目 | 一年一次、以文章/图表发布，不是每日榜单 API | 不纳入每日任务；可作为人工补充研究 |
| 第三方榜 | EvanLi/Github-Ranking、OSS Insight、star-history、GitHub-Chinese-Top-Charts 等 | 对官方 API 的聚合、可视化或语言细分；数据口径与更新频率各不相同 | 不直接依赖第三方页面；用官方 API 自行计算，便于审计和去重 |

因此系统实际监控 **10 个来源**：

| key | 榜单 | 采集方式 | 每次上限 |
|---|---|---|---:|
| `overall-stars` | 全站 Star 总榜 | Search API `stars:>=1000 sort=stars` | 50 |
| `forks-all` | 全站 Fork 榜 | Search API `stars:>=1000 sort=forks` | 30 |
| `trending-daily` | GitHub Trending 日榜 | 官方 Trending HTML `since=daily` | 页面全部卡片（当前 12） |
| `trending-weekly` | GitHub Trending 周榜 | 官方 Trending HTML `since=weekly` | 页面全部卡片（当前 15） |
| `trending-monthly` | GitHub Trending 月榜 | 官方 Trending HTML `since=monthly` | 页面全部卡片（当前 21） |
| `rising-30d` | 近 30 天新星榜 | Search API `created:>=30天前 stars:>=50 sort=stars` | 30 |
| `topic-ai` | AI 主题高星榜 | Search API `topic:ai stars:>=100 sort=stars` | 30 |
| `topic-llm` | LLM 主题高星榜 | Search API `topic:llm stars:>=100 sort=stars` | 30 |
| `topic-ai-agents` | AI Agents 主题高星榜 | Search API `topic:ai-agents stars:>=50 sort=stars` | 30 |
| `topic-mcp` | MCP 主题高星榜 | Search API `topic:mcp stars:>=50 sort=stars` | 30 |

一次运行发 **7 个 Search 请求 + 3 个 Trending HTML 请求**。GitHub Search API 未认证限制是 10 请求/分钟，已留出余量；配置 `GITHUB_TOKEN` 后为 30/分钟。Trending 卡片不含 `repo_id / created_at / topics`，系统会用 `GET /repos/{owner}/{repo}` 补全（未认证 Core 60/小时、带 token 5000/小时）。Trending 页面布局变化导致解析不到卡片时，该来源记为 `github_trending_unreadable`，不会伪造成功。Search/网络失败只影响对应来源，其余来源继续；全部失败整轮记为 `failed`。

### AI Awesome 精选目录（10 个发现来源）

`awesome` 不是 GitHub 官方榜单，而是社区精选目录；`topic:awesome` 有上万仓库，大量低星、停更或只是链接堆。按 2026-12-28 最新 Star 快照，从**直接面向 AI、社区维护的 Awesome 目录**中取 Star 最高的 10 个（剔除 `funNLP` 这类泛 NLP 工具库和 `500-AI-...Projects` 这类纯项目合集）：

| # | 目录 | 选择时 Star | 重点 | 外部 GitHub 项目 |
|---:|---|---:|---|---:|
| 1 | [f/prompts.chat](https://github.com/f/prompts.chat)（原 Awesome ChatGPT Prompts） | 181,714 | 提示词、AI 工作流与社区产品 | 0 |
| 2 | [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 149,764 | Agent、Skills、RAG 应用 | 0 |
| 3 | [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | 99,681 | MCP Servers/工具 | 5,073 |
| 4 | [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 82,396 | Claude Skills/工作流 | 36 |
| 5 | [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 60,955 | Claude Code 扩展/工作流 | 226 |
| 6 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 55,665 | 跨 Coding Agent 可复用 Skills | 708 |
| 7 | [github/awesome-copilot](https://github.com/github/awesome-copilot) | 42,512 | Copilot instructions/agents/skills | 0 |
| 8 | [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | 41,281 | Cursor 规则 | 0 |
| 9 | [Leey21/awesome-ai-research-writing](https://github.com/Leey21/awesome-ai-research-writing) | 36,995 | AI 辅助研究与学术写作 | 5 |
| 10 | [e2b-dev/awesome-ai-agents](https://github.com/e2b-dev/awesome-ai-agents) | 31,524 | 自主 Agent 项目/框架 | 115 |

**这些目录是发现来源，不把目录仓库本身当作 AI 技术实体入库。** 系统读取每个 README，见 [github-awesome.ts](../apps/api/src/github-awesome.ts)：

- 只提取 README 中指向**外部 GitHub 仓库**的链接；`/owner/repo/issues`、`/tree/main`、`.git` 等统一为 `owner/repo`，保留精选出现顺序。跳过目录自身、其他 `awesome`/`awsome` 同类目录、GitHub 导航/营销路径、附件与 all-contributors 等噪声；同一个链接只取第一次出现。
- 10 个目录中，6 个是外链收录型，可挖出外部项目；另外 4 个是仓库内 Prompt、规则、模板或配置画廊，没有外部项目链接。它们仍被每日读取并显示为 `ok / links=0 / note=no_external_github_projects`，不会误报失败，也不会把内部规则文件硬塞进知识图谱。
- 每天用 **round-robin** 在可挖目录间轮流取尚未见过的项目，默认最多 **10 个**（`AWESOME_METADATA_MAX_PER_RUN`），防止 `awesome-mcp-servers` 这种巨大目录独占名额。已存在于 `gh_repos` 的项目直接跳过；读取失败/404 不占后续名额。
- 取到项目后调用 `GET /repos/{owner}/{repo}` 获取真实元数据，随后与普通榜单项目完全同一条 AI triage、已有词条查重、2020+ 时间线、摘要与属性校验。来源写入 `source_keys_json`（如 `awesome:ai-agents`）及 `gh_monitor_rankings`（source_key=`awesome:<key>`，rank=该链接在目录中的顺序），`decision_reason` 标明 `GitHub Awesome 精选目录挖掘新增`。
- **质量门槛：链接项目自身 Star ≥ 1000** 才进入 AI triage（`AWESOME_MIN_STARS`）。目录会收录早期实验，但 AI Radar 只沉淀已有显著采用信号的项目；低于门槛的项目保留真实元数据、标记 `skipped / awesome_below_star_threshold`，不再调用 AI、不占以后名额。404/410/451 记为 `skipped / awesome_link_unavailable`；403/429 等暂时失败仅计 `awesomeDeferred`，下次重试。
- AI triage 每轮为 Awesome 新发现保留一小段名额（`min(4, max(1, floor(requested/4)))`）：默认 24 条时预留 4 条，手动 `limit` 1/4/6/8 时分别 1/1/1/2 条，避免原有高星积压让新发现永远饿死。

## 2. 每 24 小时调度

`apps/api/wrangler.toml`：

```toml
[triggers]
crons = ["0 0 * * *"]
```

- 每天 **00:00 UTC = 北京时间 08:00** 触发一次 `scheduled()`。
- `scheduled()` 用 `ctx.waitUntil(runGithubMonitor(env, { trigger: 'cron' }))` 执行完整任务，不需要前端在线。
- 运行记录保存 `started_at / finished_at / status / stats_json / error`，状态为 `completed / partial / failed`。
- 30 分钟内已有 `running` 任务时拒绝并发（手动接口返回 409 `already_running`）。
- 首次启用时历史积压较多：**每轮最多 AI 处理 24 个 pending 仓库**（`GITHUB_MONITOR_MAX_TRIAGE` 可调，手动接口可传 `limit` 1–60），每批 6 个（`GITHUB_MONITOR_BATCH_SIZE` 1–10）。剩余仓库保留 `pending`，后续每天继续，不会丢失；常规 pending 优先处理 Star 更高的仓库，同时按上文规则为 Awesome 新发现保留小段名额。
- AI 网关临时超时/5xx 时任务为 `partial`，仓库保持 `pending` 且不消耗“无效输出”重试次数；结构化输出连续无效最多 3 次后标记 `invalid`，不会写入猜测内容。
- **Workers Free 的 50 次出站 fetch 预算**：一次调用包含 10 个榜单请求（7 Search + 3 Trending）+ 10 个 `raw.githubusercontent.com` 的 Awesome README 请求 + 链接项目 Repos API 元数据 + Trending-only 仓库 Repos API 补全 + AI 调用（每批最坏情况两次：首次预算 + `finish_reason=length` 后的大预算重试）。`githubMonitorRequestPlan()` 在运行开始时预留最坏模型调用数，并在固定网络采集之后拆分辅助预算：默认 24/6 时 `reservedModelRequests=8`，`auxiliaryBudget=20`，其中 `awesomeMetadataBudget=10`、`enrichmentBudget=10`，加上 20 个固定请求与 2 个安全余量正好 50。`limit` 较大时自动加宽 batch（最多 10 条），而不是越过平台限制或丢弃 AI 待处理项。历史已保存的 Trending 元数据直接复用；链接项目也已存在于 `gh_repos` 时不再请求。
- 元数据补全因预算或临时 API 错误未完成时，仓库保留 `triage_status=pending / decision=pending / decision_reason=awaiting_github_metadata`，不会送给模型、也不会永久标记 skipped；下一轮优先用 GitHub 创建日期补全后正常进入 AI 队列。在线 `status` 分别返回 `pending`（全部待处理）、`triageReady`（元数据齐全可进入 AI）和 `awaitingMetadata`。

## 3. 完整处理链路

```text
Cron 00:00 UTC / 管理员手动运行
        │
        ▼
读取 10 个 GitHub 榜单 + 10 个 AI Awesome 精选目录 README
        │
        ├─ Search API 返回完整元数据（id/name/desc/topics/lang/star/fork/created/pushed）
        ├─ Trending HTML 解析 owner/repo、描述、语言、Star、Fork、周期新增 Star；缺失元数据用 Repos API 补齐（先复用已存元数据）
        └─ Awesome README 解析外部 GitHub 链接；round-robin 选最多 10 个未见项目，Repos API 取元数据；Star < 1000 记录 skipped 不送模型
        │
        ▼
按 full_name 聚合去重，写入 gh_repos（全量仓库观察 + Awesome 链接项目来源）与 gh_monitor_rankings（本轮名次/链接顺序）
        │
        ├─ 缺少可靠创建日期 → decision=pending / reason=awaiting_github_metadata（后续运行补全，不调用模型）
        ├─ created_at < 2020-01-01 → skipped（保持知识图谱 2020+ 的时间线范围）
        ├─ 宽口径榜单先过 AI 关键词/topics 预筛（纯教程、无关项目直接 not_ai）
        └─ 潜在 AI 仓库进入 pending
        │
        ▼
每批送入真实 AI 模型（deepseek-flash）
  输入：仓库名、描述、topics、语言、Star/Fork、GitHub 创建日期、来源榜单（含 awesome:<目录>）+ 当前完整 kg_entries 名称清单
  输出：是否 AI 相关；若相关 → 规范名 / concept|technology|product / 两段中文摘要 / 重要性 / 标签 / 理由
        │
        ├─ aiRelated=false → not_ai
        ├─ name 与现有词条重复 → duplicate，不写 kg_entries
        ├─ 名称不合规范/摘要无效 → 留 pending 重试，3 次后 invalid
        └─ 新词条 → 事务写入 kg_entries + kg_attributes + kg_entry_attributes → inserted
        │
        ▼
时间线自动读取 kg_entries，新词条按 appeared_on 出现在对应月份
```

### AI 预筛

宽口径榜（总 Star、Fork、Trending、新星榜）先由 `isLikelyAiRepo` 判断：topics 命中 `ai / llm / ai-agents / mcp / agent-skills / rag / prompt-engineering ...`，或名称/描述命中 AI、LLM、GPT、Agent、Claude、Codex、OpenCode、MCP、机器学习、深度学习、RAG 等信号。它只是减少无效模型调用的第一层，**所有正例仍由 AI 复核**；热点词不是事实结论。四个 AI 主题榜里的仓库直接进入 AI 判断。

示例：`torvalds/linux`、`yt-dlp`、`react`、`public-apis` 不会进入模型；REA 虽描述像通用逆向工具，但 topics 有 `ai / agent-skills / mcp`，会进入并最终识别为 AI Agent 产品；`MarkItDown` 的描述未直接写 AI，但 topics 有 `autogen / langchain / openai`，会进入模型由其判断为 AI 上下游基础设施。

## 4. AI 总结与结构化约束

`apps/api/src/github-monitor-ai.ts` 用真实 `AI_API_KEY` / `AI_BASE_URL` / `AI_MODEL` 调用 OpenAI-compatible Chat Completions，要求严格 JSON Schema：

```json
{
  "items": [{
    "repoFullName": "owner/repo",
    "aiRelated": true,
    "name": "规范名称",
    "category": "concept | technology | product | none",
    "summary": "中文两段简介",
    "importance": 0,
    "attributes": ["标签"],
    "reason": "入选/跳过原因"
  }]
}
```

要求与本地校验：

- **命名**沿用知识图谱规则：英文在前；有通行准确中文译名时紧接其后（`Agent Skills智能体技能`）；无通行译名保持英文（`OpenCode`、`Hermes Agent`、`ECC`、`REA`、`DeepSeek Harness`）。`normalizeDisplayName` + `isCanonicalDisplayName` 校验，中文倒序/不规范名称拒绝。
- **分类**：`concept` 方法/范式；`technology` 协议/框架/运行时/基础设施技术；`product` 具体产品、平台、工具或 Agent 应用；不相关为 `none`。
- **摘要**：中文两段，30–1600 字符，第一段是什么/为谁解决什么，第二段机制、榜单信号与边界。提示词禁止编造融资、用户数、发布日期。**summary 只写项目本身，禁止写“命中已有词条/重复入库”**；模型偶尔会错误追加此类系统说明，`sanitizeInsertedSummary` 在写入前再剥离一次，查重结论仅保存在 `decision_reason`。
- **importance**：模型给出 1–100，本地采用 `max(模型分, 采用下限)` 并封顶 96。采用下限按 GitHub Star：≥30 万→88，≥20 万→84，≥10 万→80，≥5 万→74，≥2 万→68，≥5 千→60，其余 52。既保留编辑判断，也避免总榜前三的超高星项目被压成时间线上几乎看不见的小字。重复项不写库，忽略其占位分数。
- **attributes**：1–8 个可复用标签、每个≤40 字符、大小写不敏感去重；复用 `kg_attributes`，新标签自动创建，删除词条仍走原有关联清理逻辑。
- 模型返回 `finish_reason=length` 或整批结果为空/全部无效时，丢弃该次结果并用更高输出预算重试；不会把原始半成品写入知识图谱。
- 每批重新读取 `kg_entries` 名称清单放入提示词；模型若认为项目只是已有词条（例如 Claude Code 的 `CLAUDE.md` 合集），应直接输出已有规范名，由本地查重跳过。
- 草稿/报告等其他 AI 模块不受影响；GitHub 监控独立于实时搜索与研究报告。

## 5. 查重与写入规则（多道防线）

一个候选词条进入 `kg_entries` 前必须同时满足：

1. 仓库尚未 `processed`：已插入、已判定不相关或已重复的仓库不会每天重复调用 AI。
2. `aiRelated=true`，category 为三个合法类别之一，summary/importance/attributes/name 通过严格校验。
3. `normalizeDisplayName(name)` 后通过 `isCanonicalDisplayName`。
4. **不命中现有词条**：复用知识图谱 `nameTaken`，大小写不敏感比较完整规范名，并比较英文主名（English head）。因此已有 `OpenClaw`、`Agent Skills智能体技能`、`AGENTS.md智能体指南文件` 等会跳过；`Ontology` 与 `Ontology本体` 视为重复。刚插入的新词条立即进入比较集合，同一轮不同仓库产出的同名候选也只会插入一次。
5. 仓库创建日期是真实 ISO 日期，并在 2020-01-01 到当前时间线范围内；早于 2020 的成熟项目（如 TensorFlow）标记 `before_timeline_scope`，不扰动 2020+ 时间线；缺少可靠日期的仓库保持 `pending / awaiting_github_metadata`，不调用模型也不写入，后续运行补全后继续（早期版本的 `missing_github_metadata` 记录遇到新元数据时自动恢复为 pending）。
6. 写入使用 `kg_entries` 原有约束；`appeared_on` 采用 GitHub 仓库创建日期（表示其最早公开仓库时间），时间为本轮 UTC 时间；ID 为随机 UUID。

`decision` 取值：`pending / inserted / duplicate / not_ai / skipped / invalid / error`。`duplicate` 保存模型建议的 `candidate_name` 和原因，但不改 `kg_entries`；`inserted` 保存新 `kg_entry_id`。原本已有词条从不被更新或覆盖。重复运行同一天榜单，`newRepos=0`，已有 processed 仓库全部跳过；待处理队列继续推进。`pending` 中可能有一部分仍在等待 GitHub 元数据（`decision_reason=awaiting_github_metadata`），它们不占用每轮 AI `limit`；`not_ai` 仅表示预筛或模型判断不相关，不等于从知识图谱删除。

## 6. 数据表（`0018_github_leaderboard_monitor.sql`）

| 表 | 作用 |
|---|---|
| `gh_monitor_runs` | 每次 cron/manual 运行：触发方式、起止、状态、`stats_json`（来源结果/观察数/新增/插入/重复/不相关/跳过/错误） |
| `gh_repos` | 每个 GitHub 仓库一行：元数据、首次/最近出现、来源、AI 处理状态与尝试次数、候选规范名/类别/摘要/属性/重要性、最终 decision、写入的 `kg_entry_id`、处理时间 |
| `gh_monitor_rankings` | 每次运行每个来源的榜单名次、Star、周期新增 Star、采集时间；可用于后续观察排名变化，主键 `(run_id, source_key, repo_id)` |

所有监控数据只在 staging D1；不会将 GitHub 仓库自动写成帖子、报告或研究对话。

## 7. 配置

| 配置 | 必需 | 说明 |
|---|---|---|
| `DB` | 是 | 现有 staging D1；先应用迁移 0018 |
| `AI_API_KEY` / `AI_BASE_URL` / `AI_MODEL` | AI 总结必需 | 复用已有真实模型配置；未配置时监控仍采集榜单和记录观察，但 pending 不处理、run 为 partial |
| `GITHUB_TOKEN` | 强烈推荐，可选 | Fine-grained 只读 public repo 即可；Search 从 10/分钟升至 30/分钟，Core 从 60/小时升至 5000/小时。现在每轮还需要最多 10 个链接项目的 Repos API 元数据，匿名 Core 配额更容易紧张；未配置仍可运行并自动控制预算。若出现 `github_search_http_403`、`awesome:*:metadata_http_403/429` 或补全持续失败，应添加只读 token（`wrangler secret put GITHUB_TOKEN`，严禁写进前端）。**线上目前未配置** |
| `GITHUB_MONITOR_MAX_TRIAGE` | 否 | 每轮最多 AI 处理多少 pending 仓库，默认 24 |
| `GITHUB_MONITOR_BATCH_SIZE` | 否 | 每次模型调用包含多少仓库，默认 6，最大 10 |
| `KNOWLEDGE_PASSWORD` 或 `TOPIC_DOCUMENTS_PASSWORD` | 管理接口 | 沿用已有管理员 cookie 鉴权 |

这些值放 Worker 环境变量/secrets（本地 `.dev.vars`，且已被 gitignore）。不要把 token 写入前端。`GITHUB_MONITOR_MAX_TRIAGE` / `BATCH_SIZE` 仍按上表解析，但实际运行会经过 `githubMonitorRequestPlan()`：必要时自动加宽 batch，确保 10 个榜单请求 + 10 个 Awesome README + 最坏 AI 重试 + Awesome/ Trending 元数据补全不超过 Free 计划单次 50 个 fetch；不要通过 `[limits]` 提高限额，线上账户为 Free 计划且该配置会被拒绝。

## 8. 管理接口

基址 `/api/v1/github-monitor`，全部需要管理员登录（与知识图谱共用 cookie）；匿名 401。

| Method | Path | 说明 |
|---|---|---|
| GET | `/status` | 10 个榜单来源 + `awesomeSources` 10 个精选目录（repo、focus、选择时 Star、`discovery-source`）与 `awesomeSelection` 规则、cron 配置、AI/GitHub token 是否配置、各 decision 数量、总 `pending`、可进入 AI 的 `triageReady`、等待元数据的 `awaitingMetadata`、`awesomePending`、最近 60 条已插入记录、最近 12 次运行及统计（含 `enrichmentRequests` / `enrichmentDeferred`、`awesome`、`awesomeDiscovered`、`awesomeMetadataRequests`、`awesomeDeferred`、`awesomeUnavailable`、`awesomeFiltered`） |
| POST | `/run` | 手动运行一次；可传 `{ "limit": 1..60 }` 限制本轮 AI 处理数。成功/partial 返回 200 `{run}`，已有运行 409，整轮失败 502 |

手动运行示例：

```powershell
# 先管理员登录拿到 cookie（本地演示密码见知识图谱文档）
curl.exe -c cookies.txt -H "content-type: application/json" `
  -d '{"password":"<local-admin-password>"}' http://127.0.0.1:8787/api/v1/kg/login

curl.exe -b cookies.txt -H "content-type: application/json" -d '{"limit":4}' `
  http://127.0.0.1:8787/api/v1/github-monitor/run
```

手动 `limit` 只影响本轮挑多少个 pending 进行 AI 处理，不跳过任何榜单或 Awesome 目录采集。每次手动运行仍会重新抓取 10 个榜单、读取 10 个精选目录，并记录一轮排名/发现快照。若某个 README 临时不可达，其余来源继续，整轮为 `partial` 并记录 `awesome:<key>:github_readme_unreachable`，下一轮自动重读。

## 9. 本地验证（2026-12-27）

已应用迁移 0018，并用真实 GitHub API、真实搜索后的真实 `deepseek-flash` 执行：

- 10/10 来源成功：overall-stars 50、forks-all 30、trending-daily 12、weekly 15、monthly 21、rising-30d 30、topic-ai 30、topic-llm 30、topic-ai-agents 30、topic-mcp 30，共 **278 条排名观察、199 个唯一仓库**。
- 199 个新仓库立即分流：pending 124（首轮）、prefilter 不相关 24、早于 2020 或缺少可靠元数据 47、AI 处理 4。
- 分批验证 AI 处理（每轮 limit 4 / 4 / 2）后累计：**inserted 7、duplicate 3、not_ai 24、skipped 47、pending 118**。本地词条从 188 增至 **195**（technology 51、concept 66、product 78），原有词条没有被改写。
- 新写入的 7 个词条：`REA`（product，88）、`Superpowers`（concept，88）、`ECC`（concept，88）、`DeepSeek Harness`（technology，88）、`Hermes Agent`（product，84）、`OpenCode`（product，88）、`Firecrawl`（product，86）。人工核对了摘要、类别、日期（均为 GitHub 创建日期）、重要性与属性。
- 真实被查重跳过的例子：`openclaw/openclaw → OpenClaw`、`mattpocock/skills → Agent Skills智能体技能`、`multica-ai/andrej-karpathy-skills → AGENTS.md智能体指南文件`，均 `duplicate`，没有产生重复词条。
- AI 网关曾出现一批结构化条目全部无效，任务没有写入任何内容，保持 pending；修复空批次自动重试后同一批成功。模型曾错误在 ECC/Hermes Agent 新词条摘要末尾写“命中已有词条/跳过入库”，提示词已明确禁止，写入前再剥离矛盾句，并用本地 API 修正了这两条测试生成摘要；后续 OpenCode/Firecrawl 摘要已复核无此问题。
- 管理接口：匿名 401、管理员 200；手动运行与定时触发共用同一 `runGithubMonitor`。本地验证阶段远端尚未部署；线上发布记录见第 10 节。
- 自动化测试：`github-monitor.test.js` 覆盖 10 来源配置、Trending HTML 解析、AI 预筛、采用下限权重、矛盾摘要清理、严格 triage 解析与重试、管理鉴权，以及所有受支持 `limit/batch` 组合下的 Free-plan fetch 预算不超限。

验证用真实运行在本地写入了上述 7 个新词条；118 个 pending 是刻意留给后续每日 cron 的积压队列，不是失败。 

## 10. 线上发布记录（2026-12-28）

已发布到 `ai-radar-v12-preview.pages.dev` / `ai-radar-v12-preview-api.xuchen8xiaomao.workers.dev`，线上 D1 是知识图谱唯一真源；没有把本地实验词条导入线上。

1. **迁移与备份**：先用 `wrangler d1 export` 备份线上 staging D1（迁移前 5,079,565 bytes，含当时已有的采集/研究数据），再应用 `0018_github_leaderboard_monitor.sql`。迁移只新增 `gh_monitor_runs / gh_repos / gh_monitor_rankings` 三张表，迁移前 `kg_entries=184`，监控三表为空。
2. **Worker 与定时任务**：部署 `ai-radar-v12-preview-api`，Wrangler 输出确认 `schedule: 0 0 * * *`。线上已配置既有 AI 密钥和管理员密码；`GITHUB_TOKEN` 未配置。
3. **同源管理入口**：Pages 新增 `functions/api/v1/github-monitor/[[path]].js` 网关并加入 `_routes.json`；`GET /api/v1/github-monitor/status` 匿名返回 401，管理员 cookie 返回 200，`configured.ai=true`、`configured.githubToken=false`、`sources=10`、`cron="0 0 * * *"`。
4. **首次线上验证发现并修复的问题**：首轮手动运行成功采集 10/10 来源（279 条观察 / 200 个唯一仓库），但 AI triage 返回 `partial / ai:ai_unavailable`。通过 `wrangler tail` 与安全的诊断日志确认根因是 **Workers Free 单次调用最多 50 个 subrequest**：7 Search + 3 Trending + 42 个 Trending-only 元数据补全已经耗尽额度，AI fetch 被平台拒绝，并非模型或密钥故障。独立 AI 对话仍正常（deepseek-flash，实时检索 5 个来源）。曾尝试通过 `[limits] subrequests` 调高，但 Free 计划拒绝该配置，已回退并改为代码内预算控制。
5. **修复内容**：运行时 `githubMonitorRequestPlan()` 预留最坏 AI 重试次数，再决定元数据补全预算；复用已保存的 Trending 元数据；过小 batch 自动加宽；缺元数据的仓库保持 `pending / awaiting_github_metadata` 可恢复；早期误标 `missing_github_metadata` 的记录自动恢复为 pending。`completeResearch` 的 catch 现在只记录截断后的错误名称/消息与 token 预算等安全诊断，不记录请求体或凭据。
6. **修复后线上实测**：`POST /api/v1/github-monitor/run {"limit":2}` → HTTP 200，`run.status=completed`，10/10 来源成功，279 条观察 / 200 个唯一仓库，`enrichmentRequests=2`、`invalid=0`、无错误。AI 插入 `REA`（`morluto/rea`，product，importance 88，appeared_on 2026-04-14，attributes: Agent Skills / Binary Analysis / CLI / MCP / Reverse Engineering / Security），并把 `openclaw/openclaw` 正确判为 `OpenClaw` 的 `duplicate`。线上知识图谱从 184 增至 **185**，原有 184 条未被改写。
7. **验证后的队列**：`runs=4`（3 次早期 partial 诊断运行留在审计记录中，1 次 completed），`inserted=1, duplicate=1, not_ai=23, skipped=46, pending=129`，其中 `triageReady=128, awaitingMetadata=1`；该仓库下一轮会自动重试元数据补全，不消耗 AI 额度。下一次自动 cron 为 2026-12-29 00:00 UTC（北京时间 08:00）。

后续运维：定期查看 status 的 `pending / triageReady / awaitingMetadata / awesomePending / error` 与 runs；若持续 `github_search_http_403`、`awesome:*:metadata_http_403` 或缺元数据，配置只读 `GITHUB_TOKEN`；若 AI 失败，先看 run.error（`ai_timeout / ai_upstream_error / ai_unavailable / ai_invalid_output`）与 Worker tail，再检查网关/额度。不要把 `GITHUB_TOKEN` 或任何 AI key 写入前端、仓库或日志。

## 11. AI Awesome 精选目录接入验证（2026-12-28，本地）

本次选择的 10 个目录与快照 Star 见第 1 节。代码新增 `github-awesome.ts`（目录清单、README 链接清洗、round-robin 选择、1000 Star 质量门槛），`github-monitor.ts` 负责读取 README、补齐链接项目元数据并写入既有 `gh_repos` 队列；**无需新迁移**，继续使用 0018 的三张表。`gh_repos.source_keys_json` 记录 `awesome:<目录>`，`gh_monitor_rankings.source_key` 同样可追溯，`decision_reason` 标明由哪个目录挖掘。

本地用真实网络、真实 Worker 和真实 `deepseek-flash` 连续运行 3 次小批量（`limit` 6 / 8 / 8）：

- **第一轮 `completed`**：10 个榜单 + 10 个 README 全部读取。6 个外链型目录分别解析出 5,073（MCP Servers）、36（Claude Skills）、226（Claude Code）、708（Agentic Skills）、5（AI Research Writing）、115（AI Agents）个外部 GitHub 项目；4 个仓库内画廊型目录（prompts.chat、awesome-llm-apps、awesome-copilot、awesome-cursorrules）为 `ok / links=0 / note=no_external_github_projects`。取回 10 个新链接项目元数据，AI 处理 6 个（1 个 Awesome 预留 + 5 个常规积压），插入 `Ponytail`、`Orca`、`MarkItDown`、`Claw Code`，`Claude Code` / `Agent Skills` 正确判重。
- **第二轮 `completed`**：继续取回 10 个候选，其中一个 MCP 链接已失效（404，记为 `awesome_link_unavailable`）。**Awesome 来源新增 `E2B`（`e2b-dev/E2B`，technology，Importance 78，appeared_on 2023-03-04）**；同轮常规队列新增 `Ollama`、`Graphify`、`Stable Diffusion Web UI`，`AutoGPT` 等正确判重。
- **第三轮 `partial`（单个来源瞬时网络错误，非代码失败）**：`Leey21/awesome-ai-research-writing` 的 raw README 瞬时 `github_readme_unreachable`，其余 9 个目录和 10 个榜单正常继续。**Awesome 来源新增 `treg`（`superdesigndev/treg`，technology，Importance 70，appeared_on 2026-07-15，约 1.1 万 Star 的 Agent 工具/凭证注册中心）**；同轮常规队列新增 `cc-switch`、`Open WebUI`、`Spec-Driven Development规范驱动开发`、`ComfyUI`。下一轮会自动重读失败目录，不丢来源。
- **质量门槛生效**：三轮取回的链接项目中，`<1000 Star` 的早期实验项目统一归档为 `skipped / awesome_below_star_threshold`（保留真实元数据，不送 AI、不再占名额）。前两轮验证时门槛尚未写入代码，产生的低星 pending 已在本地用同一原因归档；最终代码在取回元数据时直接过滤，第三轮实时过滤 8 个。AI 判定不相关示例：`luongnv89/claude-howto`（4.8 万 Star 的纯入门教程/模板，不沉淀为产品）。`numman-ali/openskills` 被正确归并到已有 `Agent Skills智能体技能`，未新增重复词条。
- 最终本地状态：`gh_repos` 共 234 行 = `inserted 20 / duplicate 10 / not_ai 28 / skipped 66 / pending 110`，其中 Awesome 来源 `inserted 2（E2B、treg）/ duplicate 2 / not_ai 1 / pending 5 / skipped 19`。本地 `kg_entries` 从 195 增至 **208**，新增 13 条中 2 条直接由 Awesome 目录挖掘而来，其余为同轮常规队列正常处理；原有 195 条未被改写。`status` 返回 `sources=10`、`awesomeSources=10`、`awesomePending=5`。
- 自动化：`github-monitor.test.js` 13 项通过，新增覆盖 10 个目录的选择快照、README 外部项目提取/噪声过滤、round-robin 与已见跳过、1000 Star 门槛，以及含 Awesome README 请求在内的全部 Free-plan 50-fetch 预算组合。TypeScript `--noEmit` 通过。
- **已于 2026-12-29 随只改代码的版本发布到线上**：以上是本地 staging D1 / 本地 Worker 的真实运行记录。线上 Worker 已包含 `github-awesome.ts` 与本扩展（Pages 管理接口走同一 Worker 代理，无需另加路由）；只使用已在线上的 `0018` 三张表，部署过程没有修改线上 D1。线上 `GITHUB_TOKEN` 仍未配置，建议配置后再依赖大规模每日发现。
