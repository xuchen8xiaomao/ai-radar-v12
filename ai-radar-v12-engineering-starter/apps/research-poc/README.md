# AI Radar · Cloudflare Agents SDK Sessions 本地 PoC

这是一个**完全隔离的实验应用**，用于在接入生产知识沉淀之前验证 Cloudflare Agents SDK 的持久会话与压缩记忆是否适合 AI Radar 的多轮研究对话。

- 不修改现有 `apps/api`、`apps/web`、D1 表、归档报告或任何用户会话。
- 不使用 Cloudflare 托管 Agent Memory 私有测试绑定；只使用开源 `agents@0.38.1` 的 `agents/sessions`、`agents/lifecycle` 与 SQLite-backed Durable Object。
- 不部署到 Cloudflare；`wrangler dev --local` 在本机启动 workerd/miniflare，持久状态落在本目录被 Git 忽略的 `.wrangler/state`。
- 仅本地演示账户密码与模型凭据在 Git 忽略的 `.dev.vars`；不要提交、复制到源码或打印到日志。

## 启动与体验

```powershell
cd apps/research-poc
npm install
npm run dev
# http://127.0.0.1:8788/
```

当前验证环境已运行在 `http://127.0.0.1:8788/`，使用与现有 API 相同的真实 `deepseek-flash` 网关。演示页需填写本地 `POC_ACCESS_TOKEN`（见 `.dev.vars`，不出现在仓库中）。默认线程 `loki-research-a` 保留了一轮真实 13-turn 演示，可直接查看自动压缩效果；「新线程」可建立随机新线程。清空只影响该本地 POC 线程。

## 本地模拟与线上 Cloudflare 的对应关系

| 线上 Cloudflare | 本 PoC 的本地模拟 | 是否等价 |
|---|---|---|
| Worker 路由、`export class ResearchThread extends DurableObject` | Wrangler/workerd 本地加载同一源码与 `wrangler.toml` | 代码模型相同 |
| `[[durable_objects.bindings]]` + `idFromName(threadId)` 路由到每会话对象 | 同一 binding / stub / RPC 调用 | 相同 |
| `[[migrations]] new_sqlite_classes` SQLite-backed Durable Object | Miniflare 在本机模拟 SQLite DO storage | 主要 API 行为相同 |
| DO SQLite 持久化、休眠后恢复 | `.wrangler/state` 本地磁盘持久化；重启 POC 后可继续 | 本地进程重启可验证，不等价于云端隔离/复制 |
| Workers Free/Paid 配额、实际结算、Cloudflare 边缘网络、账号权限 | 无 Cloudflare 配额和账单、无网络边缘限制 | **不等价**；免费额度和线上性能需部署到账号后验证 |
| 云上的请求 ID、兼容性日期、运行时版本 | Wrangler 4.86 本地 workerd、`compatibility_date=2026-05-03` | 接近但不保证版本完全一致 |

因此它**可以模拟线上 Durable Objects/Sessions 的开发与行为验证**，但不是线上部署本身。尤其本地估算的 tokens、延迟、并发、休眠、限流、行读写计费都不代表 Cloudflare 生产实际值。

## 已实现的最小架构

```text
Browser POC Console (Worker 静态 HTML)
   │  Authorization: Bearer <local token>
   ▼
POC Worker 127.0.0.1:8788
   │  env.RESEARCH_THREADS.idFromName(threadId)
   ▼
ResearchThread Durable Object（每线程独立 SQLite）
   ├─ agents/sessions: Session messages + tree path + FTS5
   ├─ createCompactFunction({ summarize, keepRecentTokens }).compactAfter(threshold)
   ├─ 原始行保留 / compaction overlay（只影响读取视图）
   ├─ normal agent loop: assistant.tool_calls → web_search tool → role:tool → final assistant
   └─ aingw OpenAI-compatible /chat/completions → deepseek-flash
```

- **简化后的普通 Agent 循环（当前实现）**：近期对话按正常 `user/assistant` 角色发送，上一轮助手完整回答保留原文；不在代码里抽取/绑定 `pending_question`，不做硬的指代限定规则。给模型一个普通的 `web_search` function tool，由模型按需决定是否调用：派生、计算、对上一轮内容的解释不搜；需要最新外部事实时才搜；工具结果作为 `role:tool` 返回，允许最多两轮工具调用，再产出正式回答。每次 turn 返回 `retrievalLog`（query/耗时/结果数）供本地调试，不写入最终回答正文。
- 每条用户/助手消息经 `session.appendMessage({id,role,parts:[{type:'text',...}]})` 同步写入 SQLite。
- 主模型收到的上下文来自 `session.getHistory()`：受保护开头、压缩摘要 overlay、近期原文尾部；摘要以「较早对话的结构化记忆」消息加入请求。并非把全部原始消息每轮重发。
- 原始消息行**不会删除**；`session.search()` 用 FTS5 搜原始历史，包括被压缩隐藏的原文；`getHistoryRowStats()`、`getCompactions()`、`getRecentHistory()` 用于诊断与界面统计。
- `compactAfter` 在追加消息越过估算 token 阈值后调用内置 `createCompactFunction`；它让配置的 `summarize(prompt)` 调一次模型生成结构化摘要，作为新 overlay。该 PoC 是 **Sessions 内置同步压缩**，不是 Mastra 的异步 Observer/Reflector，也不是独立托管 Agent Memory 服务。

## PoC 参数（仅为更快观察，不是生产推荐）

`wrangler.toml [vars]`：

- `POC_COMPACT_AFTER_TOKENS=1600`
- `POC_KEEP_RECENT_TOKENS=650`
- `POC_MODEL_MAX_TOKENS=2200`

`agents/sessions` 的默认 `createCompactFunction` 生产建议更保守，例如保留近期约 20,000 tokens、到约 80,000 tokens 才压缩；本 PoC 故意调小阈值，使十几轮对话即可看到真实压缩，避免为演示塞很长文本。线上阈值应按模型真实上下文、费用、回答需要及评测结果确定。

## 实测结果（2026-12-29）

用真实 `deepseek-flash` 在 `loki-research-a` 跑了 13 轮「北辰计划」虚构研究：先给初始设定（9 人、青鸟、1200 条/月、目标误报率减半、预算 80 万），之后补充要求、在第 4 轮纠正为 11 人与白鹭，再做计算、路线图、风险、决策备忘与多轮记忆核对。

- 到第 11 轮：`rawRows=22`, `rawTokenEstimate=1503`, `visibleMessages=22`, `compactionCount=0`。
- 第 12 轮追加后越过阈值，自动产生 **1 个 compaction overlay**：`rawRows=24`, `rawTokenEstimate=1837`, `visibleMessages=9`, `visibleTokens≈721`。原始行一条未删。
- 第 13 轮继续：`rawRows=26`, `rawTokenEstimate=1944`, `visibleMessages=11`, `visibleTokenEstimate=828`, `compactionCount=1`；新读请求/页面重载仍从磁盘恢复该状态。
- 摘要正确保留北辰计划、**11 人（9 人已被更正）**、**白鹭（青鸟已更正）**、基线 1200、误报 60%→720、目标降至 30%→360、预算 80 万等；压缩后的下一回答再次确认 **白鹭 / 11 人**，并正确计算 720→360、净减360、真告警约480。
- FTS5 搜 `133` 命中原始 assistant 消息 `f0a605ae…` 与 `6935b95b…`（均已被压缩覆盖、不在当前 `modelView` 的可见摘要/尾部里），证明原文没有丢，可按需回查。
- 浏览器实测 demo console 渲染压缩卡片、统计、原始行条形与搜索命中。

### 第二组回放：指代上一轮 assistant 出的互动题

真实会话 `vae-ellipsis-badcase`（可在 POC 切换该 threadId）复现用户给的 VAE badcase（纯文本设定，无图片/联网）：

1. 第一轮要求解释 `[1+T,H,W,3]` 的视频 VAE 结构，并明确在回答最后留下互动题「如果把三个 Down 全改成时空同压，latent 形状会变成什么、第一帧条件生成还自然吗？」，本轮不要作答。
2. 第二轮仅输入歧义极强的「变成什么？」。此时仅有 2 条消息、约 300 tokens，**没有发生压缩**；不能把问题归咎于长期记忆容量。
3. POC 实测（`deepseek-flash`，3.68 秒）直接承接上一轮 assistant 自己提出的问题，首句给出 `T → T/8`、`[1 + T/8, H/8, W/8, C]`，并继续讨论另一种 `[(1+T)/8,…]` 解释与首帧条件；没有重复无关的检索状态，也没有先反问用户是什么意思。

这个回放说明：**近期原文完整保留 + 普通、轻量的对话提示** 可以改善短程指代；它不证明答案中的技术判断一定正确（例如首帧条件是否“自然”仍需权威资料核对），也不代表生产问题已修复。生产旧路径每轮自动检索并拼接无关来源/检索状态，且按旧会话标题构造 query，这对「变成什么？」这样的零内容指代是纯噪声。**结论是不应把这个 badcase 过拟合为 `pending_question` 状态机或强制绑定规则；正常 Agent 消息循环 + 按需工具检索是更简单且更通用的首选。** POC 的 `web_search` 只是实验工具，与生产 RAG/引用台账尚未整合。

### 第三组回放：按需原生工具调用

给 POC 接上本地 `AI_SEARCH_URL`（同一本地网关 Search API）和普通 OpenAI-compatible function tool `web_search` 后，用同一份真实 `deepseek-flash` 验证：

- VAE 第一轮＋「变成什么？」：第一轮无搜索；第二轮也无搜索（`retrievalLog=[]`）。模型直接给出 `T→T/8`、`[1+T/8,H/8,W/8,C]` 并讨论锚点，没有检索汇报或反问指代。
- 新线程 `ondemand-search-test` 询问：「请联网核实并回答：OpenAI 的 Skydive 是哪一天发布的？它主要是什么产品？请给出可核对的来源。」模型自主发起两次 `web_search` 调用（`OpenAI Skydive 发布`、`OpenAI "Skydive" launch announcement`，各返回4条），耗时约 4.97 秒得到带 `[W1]…[W4]` 的真实工具结果，最终回答正确指出 **2026-12-14**、OpenAI 官方《认识 Skydive》、桌面计算机操作界面及官方来源链接。回答正文中的个别口误/额外推断不视为已验证事实；本测试只证明自主工具调用与 grounding 通路。
- 局部 PoC 的检索只作为当轮模型工具上下文，不写入生产 `kr_sources`，也不持久化为跨轮的外部证据台账；若用于生产，需要把真正采用的结果保存、赋予稳定 `[S#]`、在报告/引用中复用。对比之下生产旧路径是「每轮固定搜索、自动注入」，新方案是「模型选择是否调用」。硬编码指代状态机已被放弃。

保留一个更自然的产品验收方向：短追问尽量直接承接所指内容并作答，除非确实影响结论，不要主动汇报内部检索过程；最终以真实会话回放集评测为准。

### 已观察到的边界问题（评测时要继续看）

1. **压缩边界按消息数/token，而非完整问答对。** 实测内置函数保护前三条原始消息，头部可能停在一条 user 提问而把紧随的 assistant 回答放进压缩区；压缩区也可能包含一条 user 请求而没有其 assistant 回复（回复被留在尾部）。本次摘要因此把「决策备忘尚未产出」写进 Current State，但实际的决策备忘紧跟摘要以原文出现，模型后续仍能正确使用；这种时态/边界不一致可能让较弱模型混淆。后续要么调整保护策略/自定义 compaction 函数按问答轮次对齐，要么在提示中说明摘要描述的是压缩时点、尾部原文优先。
2. 摘要是**有损**的：本次把更正前的旧值也保留为「已更正」历史，属合理记忆；但细节可能被删，重要引用/精确数字需测试是否保留或靠原文 FTS recall。
3. 当前 POC **验证 Sessions 的会话持久化+内置压缩+FTS+按需 web_search 工具循环**；尚未接入生产 Worker 的附件/报告/引用台账、Working Memory/context blocks、向量召回、安全/用量计费。这是可行性 PoC，不是量产方案。
4. `agents/sessions` 在 0.38.1 文档标注 Experimental，API可能变化，生产前需锁版本、回归和评估。

## API（仅本地 POC）

除 `/`、`/api/health` 外都要本地 Bearer token：

- `GET /api/threads/:threadId/state` — 原始行统计、压缩记录、模型可见消息。
- `POST /api/threads/:threadId/turns` `{message}` — 追加用户消息 → 将压缩后的可见历史送入真实模型 → 追加助手消息；返回状态与 reply。
- `POST /api/threads/:threadId/compact` — 立即按内置函数压缩可压缩范围。
- `GET /api/threads/:threadId/search?q=` — FTS5 原始历史搜索。
- `DELETE /api/threads/:threadId/reset` — 清空该 POC 线程。

## 生产前评估问题

- 用真实 AI Radar 资料/报告上下文做回放：多轮指代、用户纠正、早期约束、数字保持、引用准确性、虚假记忆、压缩边界、回复长度。
- 阈值需要提高并测定摘要额外 token/延迟；本机真实测试第 12 轮压缩一次整体约 12.6s（含主回答生成与摘要模型调用），不是线上 SLA。
- 真正的 Cloudflare 免费额度消耗、DO 休眠、并发、版本升级与故障恢复必须小流量部署验证；在此之前不改现有生产路径。
