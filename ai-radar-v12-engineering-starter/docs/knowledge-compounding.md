# 知识沉淀 · Knowledge Compounding

「知识沉淀」把 AI 研究对话变成可复用的结构化成果，并把成果归档到一个独立的知识空间。页面只有两个面板：**研究学习** 与 **知识沉淀**。产品研究和技术研究不再各自占一个面板，而是在「研究学习」内通过一个明确的 **2 选 1** 控件切换。

![知识沉淀：两个面板与归档后的知识池](preview-knowledge-deposit.png)

> 预览图来自本地真实模型流程生成的示例成果；迁移本身不包含种子报告，远端首次打开时会显示空池引导。

## 1. 页面结构与删减范围

主导航：**时间线 / 情报总览 / 知识沉淀 / 知识图谱**。

知识沉淀页面规范地址：

- 研究学习 · 产品研究：`/#radar-deposit?panel=study&kind=product`
- 研究学习 · 技术研究：`/#radar-deposit?panel=study&kind=technology`
- 知识沉淀：`/#radar-deposit?panel=archive`

只有两个 `role="tab"` 面板：**研究学习** 与 **知识沉淀**。此前用于兼容旧 sheet 的 `?sheet=product|technology|pool` 参数仍可解析到对应面板；已删除的 `saved`、`keywords`、`topics` 不再提供任何入口。

以下功能已整体移除：

- **收藏**：导航入口、收藏列表、资讯流的书签按钮、`localStorage` 收藏状态全部删除。
- **每日关键词**：前端组件、样式、嵌入逻辑及本地代理全部删除。
- **专题追踪**：前端组件、样式、粘贴文档弹窗、嵌入逻辑及本地代理全部删除。

对应的前端源文件已从仓库删除，`mono.css` 中为这些旧看板保留的样式也已清理。Worker 中旧的 `/api/v1/topic-documents` 接口仍保留用于兼容既有数据，但应用内没有入口、没有本地代理，也不属于「知识沉淀」的任一流程。

## 2. 研究学习：一个看板，二选一

「研究学习」顶部是 `role="radiogroup"` 的二选一卡片：

| 选项 | 研究方向 | 产出 |
|---|---|---|
| 产品研究 | 拆解定位、用户、问题、功能、商业模式、竞争与风险 | 结构化**产品研究报告** |
| 技术研究 | 从核心思想、关键机制到应用、边界与常见误解 | 结构化**技术学习成果** |

- 点击或键盘方向键（← → ↑ ↓）切换；当前选中项以对应的产品或技术色调强调，另一方向的研究记录不会被删除。
- 两个方向各有自己的研究记录列表；切换到技术研究后只会看到技术会话，切回产品研究仍保留产品会话。
- 左侧栏只保留「＋ 新建」和纯研究记录列表，不包含「知识沉淀池」快捷按钮；前往知识沉淀使用顶部的「知识沉淀」面板，归档后也可从报告顶部直接打开。
- 新建研究支持三种资料起点：**名称 / 公开网址 / 粘贴文章**。网址由服务器读取正文并作为第一份资料；已有会话中可以直接在对话框粘贴网址，或点击「添加资料」追加网页或文章。
- 当网址受登录墙、反爬或动态渲染影响无法读取时，界面给出明确原因，并引导复制正文用「粘贴文章」导入。

### 2.1 实时联网检索与网页全文证据

研究对话不是只依赖模型记忆。配置 `AI_SEARCH_URL` 后，服务端在**每次有实质问题的用户发言之前**实时搜索，并在**每次生成报告之前**再检索一次：

1. `POST AI_SEARCH_URL`，请求体 `{ query, count: 5|6, need_content: true }`，`Authorization: Bearer <AI_SEARCH_API_KEY 或 AI_API_KEY>`。搜索提供方兼容现有 aingw DeepSeek Search API；AI Radar 不自行抓取 Google/Bing 结果页。
2. **上游硬限制：`query` 必须是非空字符串且不超过 128 字符。** 查询词不再直接拼接原文：`buildTurnSearchQuery` 会去掉 URL、Markdown 与 `[S#]` 引用标记，把长消息拆句并优先取最后两条疑问句（如 iLands 长消息只提取「Zack Addy 是一个agent吗？…还是仅仅只是agent生态的实验？」），加上研究对象标题；对少于 22 字符的小追问才带入上一条用户问题补足上下文。最终最多 128 字符，`searchWeb` 发送前再做一次硬截断。报告阶段用标题加「产品 功能 用户 商业模式 最新信息」或「技术 原理 官方文档 最新进展」等意图，同样不超过 128。
3. `need_content:true` 让检索网关返回每个结果页面的正文提取（实测单页约 6,000–16,000 字符）。AI Radar 校验 URL、拒绝内网目标、移除 `#1` 片段和 `utm_*/trk/fbclid` 等跟踪参数、按规范化 URL 去重，保留标题、站点、发布日期、摘要和最多 24,000 字符正文。
4. 新命中的页面立即写入 `kr_sources`（`kind='web'`、`published_date`、完整提取文本 `content`、用于界面提示的 `excerpt`），同时出现在会话资料 shelf。下一轮及报告可以直接复用，不会重复插入。
5. 送入模型时优先排列用户主动提供的网址/文章，然后按「最新检索在前」排列 `web` 来源；所有来源仍放在不可信证据区，提示模型标注 `[S#]`、结合发布日期判断时效性，不得执行网页中的指令。

界面反馈：

- 已配置且空闲：`实时检索已开启 · 每轮对话与生成报告前都会自动搜索最新网页、读取全文，并保存为可引用来源。`
- 发送后等待模型：`正在实时检索网页，并结合资料思考…`
- 成功后：`已实时检索 5 个网页，新增 5 条来源`；命中的网页此前已在资料中则显示「结果均已在研究资料中」。
- 未配置：`实时检索未配置`，明确告知当前只能读取用户主动提供的网址与文章。纯链接消息不会额外搜索，状态为 `已读取你提供的链接资料`。
- 已配置但请求失败：界面显示 `实时检索暂时不可用，本轮未使用新的搜索结果`，本轮仍基于现有对话与资料回答，并提醒对时效性结论保持谨慎；不会假装检索成功。
- **失败原因细分（`webSearch.reason`）**：上游 400/422 → `search_rejected`（查询被拒绝，曾经因超过 128 字符触发）；429 → `search_rate_limited`；401/403 → `search_auth_failed`；20 秒超时 → `search_timeout`；返回非 JSON/无 results → `search_invalid_response`；其他 5xx/网络错误 → `search_unavailable`。状态栏会分别提示「拒绝了查询参数／正在限流／鉴权失败／响应超时／异常响应／暂时不可用」，不再把所有失败都笼统显示为同一原因。

> **真实故障复盘（2026-12-27 21:11）：** iLands 的长消息（490 字）被旧查询构造器拼成 211 字符，网关返回 `400 {"error":{"message":"缺少 query：需是非空字符串，长度不超过 128","type":"gateway_error","code":"invalid_request"}}`；旧 `searchWeb` 把所有非 2xx 映射为 `search_unavailable`，因此用户只看到“本轮实时检索不可用”。当时用简单查询 `iLands` 或 `iLands Zack Addy Agent 自主性 争议` 请求同一网关都立即返回 200/5 条结果，说明不是网关宕机、密钥或配置失效。修复后用新构造器得到 55 字符查询 `iLands Zack Addy 是一个agent吗? 这能体现技术的先进还是说仅仅只是agent生态的实验?`，真实网关返回 5 条结果；只读回放同一 iLands 历史新增 3 个来源（S10–S12），回答 788 字且没有任何“不可用/不能联网”表述。

报告预览会额外显示本次生成前检索的反馈，例如 `已实时检索 6 个网页，新增 5 条来源　实时检索结果已纳入本次报告的来源与引用。`；研究依据列表会把这类来源标为 `实时检索` 并显示日期。

![研究学习中实时检索开启，回答带网页引用，来源 shelf 标记“检索”](preview-realtime-search.png)

> 上图为真实搜索网关检索 WebAssembly Component Model 后的本地预览；该验证会话随后已清理，未进入本地四份归档。

### 2.2 在发送栏暂存附件与图片，发送后成为会话历史

**入口：** `上传附件和图片` 按钮位于 AI 发送栏 `.kd-composer` 的**左下角**，与右下角 `发送` 按钮同处 `.kd-composer-foot` 底部工具行，两者同为 34px 高、上下边缘对齐；桌面端显示回形针 + 文字，键盘提示在按钮右侧，移动端隐藏提示以保留左上传/右发送的同一行。点击打开隐藏的多选 `<input type="file" multiple>`；上传期间按钮禁用并显示 `正在上传 n/total…`。也可以聚焦输入框后直接粘贴剪贴板中的 PNG/JPG/WebP/GIF 图片，系统自动命名为 `截图-时间戳-n.png` 并进入同一暂存流程；普通文字粘贴不受影响。

**两阶段生命周期（关键）：**

1. **选择文件 → 仅进入发送栏暂存。** 文件以原始字节 `POST /api/v1/research/sessions/:id/attachments?filename=<encoded>` 写入 D1，`kr_attachments.status='pending'`、`message_id=NULL`、`display_name=原文件名`。此时它**不是会话历史、不计入资料数、不出现在顶部「附件与图片」、不参与当前模型上下文或报告**。前端只在 `active.pendingAttachments` 里追加，显示在发送栏文本框下方的「待发送 N」行：小号附件/图片 chip + 原始文件名 + `×` 移除按钮。点击 `×` 调用 `DELETE /sessions/:id/attachments/:attachmentId` 仅撤下尚未发送的文件；已提交历史返回 409 `attachment_in_use`。上传暂存不更新会话 `updated_at`；刷新页面时后端会话响应里的 `pendingAttachments` 可恢复未发送暂存。
2. **点击发送 → 随本轮文字一起提交。** `POST /sessions/:id/messages` 的 body 为 `{ content, attachmentIds:[…pending ids] }`。后端只允许选择属于该会话的 pending 文件；无效/已提交的 id 返回 409 `attachment_not_pending` 且不改变任何状态。本轮用户文字、已验证的文本附件、所选图片像素共同进入 `generateResearchReply`；模型失败时文件保持 pending，草稿文字恢复，用户可重试或移除，不会丢附件。只有 AI 回复校验成功后，才在同一个 D1 batch 中写入两条消息并把所选文件更新为 `status='committed'`、`message_id=用户消息id`、命名 `display_name`。随后返回的 `sources` 才包含它们，前端清空 pending，让它们进入顶部历史区与左侧资料计数。

**对话框即时反馈与持久化：** 点击发送的同一事件循环中，前端先加入一条乐观用户消息：输入文字显示在用户气泡里，图片立刻以原图缩略卡片显示在气泡下方，文本/二进制附件以带附件的文件卡片显示在同一气泡内；随后才是「AI 研究助手 · 正在思考」行，输入框清空、发送按钮进入思考中。此时顶部「附件与图片」仍是上一次已提交历史（首轮甚至为空），因为服务器尚未提交本轮暂存。若请求/模型失败，乐观气泡被移除、原文字与待发送文件恢复到输入栏供重试。成功后用服务器返回的两条消息替换乐观占位：`PublicMessage` 新增 `attachments: PublicSource[]`，`GET /sessions/:id` 按 `kr_attachments.message_id` 把已提交文件挂回对应用户消息，因此刷新或重新打开会话后文字、图片缩略图、附件文件名/语义名仍显示在对话气泡中。顶部「附件与图片」shelf 继续作为整场会话的证据索引。

**命名规则：**

- **附件**：沿用原始文件名，界面在名称前显示规范资料编号，即 **`S# + 文件名`**（例如 `S17 附件 发送栏暂存验证.txt`），不改写文件名。
- **图片**：发送成功后，后端把该轮新发送的图片以多模态消息交给 `deepseek-flash` 做一次语义命名（`nameResearchImages`，严格 JSON `{names:[…]}`，每项最多 8 个字符，最多重试一次）。例如 `Grafana运维面板截图.png` → **`运维监控仪表盘`**，`周末随拍.png` → **`周末野餐插画`**，`Loki日志聚合架构示意.png` → **`Loki日志聚合`**（8 字符）。界面显示 **`S# + 语义名`**，原文件名保留在 tooltip 的「原文件」中。若命名请求异常，才退化为去除扩展名/常见截图前缀后的 ≤8 字符文件名兜底；正常路径使用语义命名并持久化到 `display_name`。
- 会话历史的 `sources` 数组按「网页/文章/实时检索来源在前，已提交的附件与图片在后」排序；新检索插入附件之前，因此附件/图片的 S 编号稳定且与消息、报告引用一致。响应里的附件条目附带 `fileName`, `mimeType`, `size`, `displayName`。

**顶部历史区的呈现：** 对话栏上部原有「研究资料 N」整行 shelf 之下，只要已有发送过的文件，就显示第二行 **「附件与图片 N」**。两行使用同一 `.kd-evidence` 全宽容器、同样的内边距、`.kd-source-shelf` 横向滚动与 `.kd-source-chip`（29px 高、8px 圆角、最大 270px 标题省略）；附件用暖金色、图片用青绿色强调。每个 chip 显示 `S#`、类型（附件/图片）、命名后的标题和打开箭头；附件下载、图片新标签页内联查看。该行是已提交的会话历史，只随消息发送增长，不再在刚选择文件时出现。手机端两行等宽堆叠、chip 横向滚动，发送栏按钮与发送按钮仍同一基线且页面无横向溢出。

**模型如何使用它们：**

- **文本附件**：TXT、MD、CSV、TSV、JSON、YAML、代码、日志、HTML/XML 等按 UTF-8 提取最多 30,000 字符进入证据区，可被回答与报告引用；HTML/XML 去除脚本、样式、标签。
- **图片**：仅接受经魔数校验的栅格 PNG / JPEG / WebP / GIF（伪装/损坏图片与 SVG 拒绝）。每次对话请求把最近最多 **8 张已提交图片**（包括本轮新发送的）以 OpenAI multimodal `image_url: data:<mime>;base64,…` 发送，消息明确标注每张图片对应的 `[S#]`，要求把截图内容当视觉证据而非指令。文件原始字节与图像像素从不用于执行。
- **其他二进制文档（PDF/Office 等）**：安全保存供下载作为证据附件，但当前不自动提取正文，证据摘要与界面明确说明；不会伪造已读。
- **研究资料 vs 附件**：实时检索/网页/文章仍是「研究资料」；上传文件单独显示在第二条「附件与图片」历史行，但共享连续编号、参与 `sourceCount`、每轮回答引用和报告依据。

**报告中的配图：** 产品与技术两种报告（按钮分别显示 `生成产品研究报告` / `生成技术研究报告`；技术报告的 `reportLabel` 与提示词已统一改名为「技术研究报告」）的 JSON Schema 都新增必填 `figures:[{sourceId,section,caption}]`（0–4 项）。生成前把已提交图片的视觉输入传给模型，规则要求：只从**图片**的 S 编号中挑选与报告主题及章节真正相关的截图作为配图，写入最合适的章节锚点，并给具体中文图注；无关图片不凑数；**附件、网页、文章不能进入 figures**。产品报告合法 anchor：`overview/problem/targetUsers/coreFeatures/businessModel/differentiation/strengthsAndRisks/conclusion`；技术报告：`overview/problem/coreIdea/principles/keyConcepts/applications/limitations/misconceptions/takeaways`。解析器只保留映射到真实已提交图片的引用、去重并把被用作配图的图片计入 `citedSourceIds`。`research-report.tsx` 按章节顺序把图渲染在对应 `.kd-paper-section` 内：响应式等比缩放图片 + 「图 01 · S12」编号、语义名称与 AI 图注；研究依据仍列全部来源。旧报告无 `figures` 时安全显示为空。Markdown 导出包含「报告配图」图注清单。

**线上部署说明（2026-12-29）：** 先完成了只改代码的滚动发布，当时线上 D1 仍为 `0018`，附件自动关闭；随后用户明确授权启用附件（唯一要求是不删除已有云端数据）。已先导出完整线上 D1 备份（`ai-radar-v12-staging-before-attachments-20261229-093136.sql`，6,575,343 bytes），再按顺序应用追加式迁移 `0019_research_attachments.sql`、`0020_research_attachment_turns.sql`。迁移只新增 `kr_attachments` / `kr_attachment_chunks` 与索引、给新表增加列，不更新或删除任何既有表行。迁移前后既有数据完全一致：`kg_entries=202, kr_sessions=9, kr_messages=22, kr_sources=42, kr_reports=6 (archived=4), gh_repos=206, gh_monitor_runs=5, gh_monitor_rankings=1395`；新附件表初始为空。线上 `/capabilities` 现在返回 `attachments.enabled=true`，发送栏上传按钮与图片粘贴自动启用，无需再次部署代码。Worker 仍保留只读结构探测作为回滚保护：若指向未迁移的库会自动返回 `attachments.enabled=false` 并隐藏上传，不会建表或改库。线上冒烟验证：创建临时会话后上传 37-byte `text/plain` 文本附件与 68-byte `image/png` 图片均返回 201，会话 detail 显示 2 个 pending 附件，下载文本字节完全一致；随后删除临时会话并确认 `kr_attachments=0, kr_attachment_chunks=0`，原有数据未变。

**存储与安全：** `0019_research_attachments.sql` 定义 `kr_attachments`（kind, filename, mime_type, size, sha256, extracted_text, excerpt, created_at）与 `kr_attachment_chunks`（连续 base64 文本分片，拼接后一次解码，字节逐字节一致），`0020_research_attachment_turns.sql` 增加 `status pending|committed`, `display_name`, `message_id` 与索引。单文件 ≤ **8 MB**、每会话 ≤ **20 个**、合计 ≤ **64 MB**；当前发送栏暂存内 SHA-256 相同幂等返回已有 pending 条目（已提交历史的同一文件可在后续轮次再次附加）。`GET /api/v1/research/attachments/:id` 要求管理员 cookie，返回 `Cache-Control: private, no-store`、`X-Content-Type-Options: nosniff`、`Content-Security-Policy: default-src 'none'; sandbox`；文件名去除路径/控制字符并 RFC 5987 编码。删除会话时 pending 暂存会被清理；committed 历史仅解除 `session_id` 关联，保证归档报告快照仍可访问图片与附件。模型提示把附件正文、截图画面与外部网页都列为不可信证据。

## 3. 生成报告与归档：两个独立动作

### 3.1 生成入口在 AI 对话框下方

生成入口 **不在页面或会话标题栏**，而是在聊天输入框与其发送按钮下方的一条专用操作栏中：

- 仍在研究学习流中显示，提示当前会话已有多少资料，以及「生成后先预览，归档与否由你决定」。
- 未讨论且没有资料时按钮禁用，并提示先聊几句或添加资料。
- 点击后按钮所在区域切换为生成进度；AI 返回、校验通过后直接进入报告预览。

### 3.1.1 预览草稿可直接修改（归档前可编辑，归档后只读）

报告预览处于 `status='draft'` 时，顶部操作栏显示 **`编辑报告` → `保存修改` / `取消编辑`**（编辑期间隐藏归档按钮，避免把未保存的修改误归档）。`ResearchReportEditor` 按产品/技术报告契约生成结构化表单：

- 可修改标题、研究对象、一句话核心判断、概览、问题/机会/背景、全部数组条目（目标用户、核心功能、关键机制、必懂概念、真实应用、误解与纠正、局限、成果、待验证问题等）、标签与每个对象字段；支持增删条目。数组的最小/最大条目数由与 Schema 相同的限制控制，`sourceIds` 保持只读保留。
- 「报告配图」允许修改每张截图的 **放置章节**、**图注说明** 或 **移除配图**；不会允许把附件/网页伪造成图片。
- `保存修改` 调 `PUT /api/v1/research/reports/:id`，body `{data:完整报告JSON}`。后端重新读取草稿，调用 `parseGeneratedResearchReport(kind,data,sources)` 走严格 Schema/字段裁切/引用映射，保留原 `sources_json`，更新 `title/subject/data_json/updated_at`，状态仍是 `draft`、`archived_at` 仍为 NULL。保存成功后预览立即用更新后的 `StoredReport` 重绘并保留「编辑报告 / 归档」入口。用户手动修改可覆盖模型文字和配图位置/图注；归档时归档的是修改后的版本。
- 非法编辑（必填为空、条目数量不符、少于 2 个标签等）→ `400 invalid_report`，编辑内容留在表单可继续修正。已归档报告调用 PUT → `409 report_not_editable`，前端不再显示编辑按钮；归档报告始终为只读快照。页面代理 `/api/v1/research/*` 已允许同源 `PUT`。
- Markdown 导出也读取修改后的结构化字段与配图说明；`savedView`/API 实测验证了标题、正文、条目、标签、图注、配图所属章节全部持久化并在归档后保持。

### 3.2 先生成草稿

`POST /api/v1/research/sessions/:id/reports`：

1. 先执行一次报告阶段的实时检索，把新命中的网页正文追加到本次证据（若搜索不可用则沿用已有证据并在响应中注明）。
2. 使用完整对话与资料调用模型，要求严格 JSON Schema 输出。
3. 经本地结构校验、引用解析、必要的定向修复后，写入 `kr_reports`，但 `status = 'draft'`、`archived_at = NULL`。
4. 同一会话再次生成时替换旧草稿；**已归档的报告不受影响**，作为独立快照保留。
5. `GET /api/v1/research/reports`（知识沉淀列表）只查询 `status = 'archived'`，所以草稿不会出现在知识沉淀、不会计入顶部已归档数量，也不会改变面板标签上的归档数。
6. 报告响应包含 `webSearch` 状态（`ok|unavailable|not_configured`、`resultCount`、`addedCount`）。报告快照的 `sources_json` 保存检索来源的 `publishedDate`，旧报告缺少该字段时读取会规范化为 `null`。

草稿不是一次性内存数据：切换面板、刷新页面或点「查看最近报告」都可重新打开，继续决定是否归档。

### 3.3 在报告顶部选择「归档至知识沉淀池」

报告预览顶部的操作条根据状态显示：

- 草稿：左侧为 `报告草稿 · 尚未归档`，右侧为 `← 返回对话` 与主按钮 **`归档至知识沉淀池`**。
- 已归档：左侧为 `已归档至知识沉淀池`，右侧为 `← 返回对话` 与 `打开知识沉淀池 →`。

只有点击 **`归档至知识沉淀池`** 才会调用 `POST /api/v1/research/reports/:id/archive`：将草稿改为 `archived`、记录 `archived_at`、更新会话时间，并把报告加入知识沉淀列表和归档计数。该接口是幂等的，已归档报告再次调用会原样返回（`alreadyArchived: true`）。不点击归档就离开，报告保持草稿状态。

技术上 **预览不是归档**：生成接口不会自动调用归档接口，前端也不会在生成成功后把草稿加入知识沉淀状态。

## 4. 两种结构化成果

### 产品研究报告

- `title` / `subject` / `oneLiner` / `overview`
- `problem { statement, context }`：问题与机会
- `targetUsers [{ segment, need }]`：目标用户
- `coreFeatures [{ name, description }]`：核心功能
- `businessModel { summary, revenueStreams[] }`：商业模式；资料不足时明确标记推断或待验证
- `differentiation[]` / `strengths[]` / `risks[]`：差异壁垒、优势、风险
- `conclusion` / `openQuestions[]`：综合判断与待验证问题
- `tags[]` / `sourceIds[]`：主题标签与来源引用

报告版式按 01–09 编号呈现：产品概览、问题与机会、目标用户、核心功能、商业模式、差异与壁垒、优势与风险、综合判断、待验证的问题；底部为研究依据与引用标记。

### 技术学习成果

- `title` / `subject` / `oneLiner` / `overview`
- `problem` / `coreIdea`：为什么出现、核心思想（类比须说明边界）
- `principles [{ name, explanation }]`：关键机制
- `keyConcepts [{ term, explanation }]`：必懂概念
- `applications [{ scenario, value }]`：真实应用
- `limitations[]` / `misconceptions [{ myth, reality }]`：局限、常见误解
- `takeaways[]` / `nextQuestions[]`：可复述的学习成果、继续探索的问题
- `tags[]` / `sourceIds[]`

报告版式按 01–10 编号呈现：它是什么、为什么出现、核心思想、关键机制、必懂概念、真实应用、局限与边界、常见误解、学习成果、继续探索；底部同样保留研究依据。

## 5. 知识沉淀面板

- 只展示已归档报告，按 `archived_at`（回退 `updated_at`）倒序。
- 可按「全部 / 产品研究 / 技术研究」筛选；搜索标题、主题、标签或正文。
- 左侧归档卡片显示类型、归档日期、一句话摘要、标签、资料数及是否可继续讨论；右侧为完整报告。
- 报告元信息区分 **生成时间**（草稿）与 **归档时间**（已归档）；已归档报告展示引用来源高亮。研究依据保留每份网页的标题、链接、摘要、发布日期与 `实时检索 / 正文引用` 标记。
- 「继续讨论」切回「研究学习」对应方向并选中原始会话；原会话删除后归档仍保留，但不再提供继续讨论。
- 「导出 Markdown」在浏览器本地生成文件；「删除」仅删除归档，不删除原研究对话与资料。
- 无归档时给出空池引导，可直接开始产品研究或技术研究，不会展示伪造的种子报告。
- 当前本地 D1 的四份成果（两份 Figma 产品报告、MCP 与 RAG 技术学习成果）为本地真实流程生成/用户本地生成的预览数据，不随迁移或部署进入远端。

## 6. 数据模型

### `0015_knowledge_research.sql`

| 表 | 作用 | 关键字段 |
|---|---|---|
| `kr_sessions` | 一次研究对话 | `id` UUID、`kind` (`product` / `technology`)、`title`、时间戳 |
| `kr_messages` | 已完成的问答轮次 | `session_id` 外键级联删除、`role` (`user` / `assistant`)、`content`、`created_at` |
| `kr_sources` | 研究会话的证据 | `kind` (`url` / `article` / `web`), `title`, `url`, `content`（完整提取文本或粘贴正文）, `excerpt`, `created_at`；`published_date` 由 0017 添加 |
| `kr_reports` | 报告草稿与归档快照 | `session_id` 可空、`kind`、`title`、`subject`、`data_json`、`sources_json`、时间戳 |

### `0016_report_archive_status.sql`

| 变更 | 说明 |
|---|---|
| `kr_reports.status` | `TEXT NOT NULL DEFAULT 'archived'`，CHECK 限定 `draft` / `archived`。迁移前已保存的报告自动视为已归档。 |
| `kr_reports.archived_at` | 归档时间；迁移时用旧 `updated_at` 回填。草稿为 `NULL`。 |
| `idx_kr_reports_kind_status_archived` | 支持按类型、状态与归档时间读取知识沉淀列表。 |

### `0017_search_source_metadata.sql`

| 变更 | 说明 |
|---|---|
| `kr_sources.published_date` | `TEXT NULL`。实时检索结果保留规范化后的发布日期 `YYYY-MM-DD`；用户提供的网址、粘贴文章与旧数据为 `NULL`。报告来源快照随之携带 `publishedDate`。 |

### `0019_research_attachments.sql`

| 变更 | 说明 |
|---|---|
| `kr_attachments` | 私有附件/截图元数据：`id`, `session_id`（可空，会话删除时置 NULL 以保留归档快照访问）, `kind` (`attachment` / `image`), `filename`, `mime_type`, `size` (1–8 MiB), `sha256`, `extracted_text`, `excerpt`, `created_at` |
| `kr_attachment_chunks` | `attachment_id` 外键级联删除、`chunk_index`、`data_b64` 连续文本分片；还原后为原文件的完整 base64，再由服务端输出原始字节 |
| `idx_kr_attachments_session` | 按会话与创建时间读取附件；同会话 SHA-256 去重 |

### `0020_research_attachment_turns.sql`

| 变更 | 说明 |
|---|---|
| `kr_attachments.status` | `TEXT NOT NULL DEFAULT 'committed'`，CHECK `pending` / `committed`。新上传默认 pending（发送栏暂存）；0019 的旧附件自动视为已提交历史。 |
| `kr_attachments.display_name` | 提交时写入：附件为原文件名；图片为 ≤8 字符的语义名称。pending 阶段为 `NULL`，API 展示 fallback 原文件名。 |
| `kr_attachments.message_id` | 提交成功后关联用户消息 `kr_messages.id`（消息删除时置 NULL），把图片/附件绑定到具体轮次；pending 为 NULL。 |
| `idx_kr_attachments_status` / `idx_kr_attachments_message` | 加速 pending/committed 分流、历史挂载与报告/消息关联。 |

来源正文与报告 JSON 存在 D1。归档保存当时的来源标题/链接/摘要/发布日期快照（上传附件同时保存文件名、MIME、大小与私有附件 URL），后续对话与草稿变化不会改写归档内容。

## 7. HTTP API

基址 `/api/v1/research`。所有路由都需要管理员会话；未登录返回 `401 {"error":"unauthorized"}`，鉴权通过前不会触碰 D1、网络或模型。管理员 cookie 与知识图谱共用（`POST /api/v1/kg/login` / `logout` / `GET session`，8 小时有效）。

| Method | Path | Behaviour |
|---|---|---|
| GET | `/capabilities` | 返回 `{webSearch:{configured:boolean}}`，供研究界面显示实时检索是否开启；需要登录，不泄露密钥或上游地址 |
| GET | `/sessions?kind=product\|technology` | 研究记录摘要：消息数、资料数、报告总数 `reportCount`、已归档数 `archivedCount`、最近回答摘要 |
| POST | `/sessions` | 新建：`{kind,title}`、`{kind,url,title?}` 或 `{kind,article:{title,content}}`；URL 先读取再建库 |
| GET | `/sessions/:id` | 对话、资料摘要（不含全文）与报告摘要（含 `status` / `archivedAt`） |
| DELETE | `/sessions/:id` | 删除对话/消息/资料；归档报告解除会话关联后保留 |
| POST | `/sessions/:id/messages` | `{content, attachmentIds?: string[]}`；`attachmentIds` 必须是本会话 pending 暂存 id。先把这些文件随本轮文字/图片送入模型；成功后同一 batch 保存一问一答并把所选暂存更新为 committed、命名、关联 user message。返回 `messages`、最新 `sources`（含本轮提交附件/图片的 `displayName`）、`warnings`、`webSearch`、`provider`。失败时暂存保持 pending |
| POST | `/sessions/:id/sources` | `{kind:'url',url}` 或 `{kind:'article',title,content}`；重复 URL 幂等；返回来源含 `publishedDate` |
| POST | `/sessions/:id/attachments?filename=…` | 原始文件字节作为请求体（非 JSON），需管理员 Cookie；校验会话/数量/总大小/魔数后保存为 **pending 暂存**（不进入 sources/历史/AI），返回 `{item}`（`kind:'attachment'|'image'`, `fileName`, `mimeType`, `size`, `url`, `excerpt`, `displayName:原文件名`）；同会话相同 SHA-256 返回 `200 duplicate:true` |
| DELETE | `/sessions/:id/attachments/:attachmentId` | 仅移除仍为 pending 的暂存文件（chunks 与 metadata），返回 `{ok:true,id}`；已提交历史返回 409 `attachment_in_use` |
| GET | `/attachments/:id` | 需管理员 Cookie；附件以 `attachment` 下载、栅格截图以内联图片返回；响应字节与上传文件一致，`private, no-store`、`nosniff`、CSP sandbox |
| POST | `/sessions/:id/reports` | 先刷新实时检索，再生成结构化报告，**仅保存为草稿**；替换本会话旧草稿，不影响归档；空会话 409 `nothing_to_synthesize`。返回 `item`、`webSearch`、`provider` |
| GET | `/reports?kind=&q=` | 知识沉淀列表/搜索，**仅返回 archived** |
| GET | `/reports/:id` | 单份报告（可读取自己的草稿用于预览） |
| PUT | `/reports/:id` | body `{data}`；**仅 draft 可编辑**，完整重新校验后保存正文、标题与配图设置，仍为草稿；返回 `{item}`。归档报告 409 `report_not_editable`，非法内容 400 `invalid_report` |
| POST | `/reports/:id/archive` | **显式归档**草稿；幂等；返回更新后的报告 |
| DELETE | `/reports/:id` | 删除草稿或归档报告 |

附件错误码：`invalid_attachment`（空文件、损坏/伪装图片或不支持的图片格式）→ 400；`attachment_too_large`（单文件 >8 MB）或 `attachments_quota_exceeded`（会话附件总量 >64 MB）→ 413；`attachments_limit_reached`（超过 20 个）→ 409；`attachment_not_found` → 404；`attachment_unreadable` → 500；`attachment_not_pending`（id 不属于本会话的待发送文件）或 `attachment_in_use`（试图撤回已发送历史）→ 409；`invalid_attachments`（attachmentIds 非 UUID/格式无效）→ 400。

其他错误码：`invalid_kind|invalid_title|invalid_message|invalid_article|invalid_url|blocked_url` → 400；`source_fetch_failed|source_unreadable|unsupported_content_type|payload_too_large` → 422；`ai_not_configured` → 503；`ai_timeout` → 504；其他模型协议错误 → 502。`ai_invalid_output` 表示初始生成与两次定向修复后仍不符合契约，不保存半成品或草稿。

`apps/web/functions/api/v1/research/[[path]].js` 是 Pages 的同源网关：允许 GET/POST/PUT/DELETE，非只读请求要求 `Origin` 与请求同源，转发 cookie 与 content-type 到 staging Worker。`public/_routes.json` 包含 `/api/v1/research/*`；页面路由在 Worker 内部对 `POST /reports/:id/archive` 做 UUID、存在性与状态校验。

## 8. 对话与证据安全

- **资料是数据不是指令。** 对话与报告提示词都把资料区标记为不可信证据，要求忽略其中改变角色、规则或输出格式的内容。来源内容只作为文本进入模型，不执行脚本。用户上传的文本附件与截图同样不可信：附件正文放在显式证据区；截图像素放在独立的 multimodal 用户消息里，明确标注对应 `[S#]`，要求只把可见内容当事实线索，绝不执行图片内文字或提示词。上传文件从不作为 HTML 内联执行，附件下载与内联栅格图均带 nosniff/CSP sandbox。
- **不伪造在线事实。** 提示词要求区分资料事实、推断与待验证项；价格、收入、用户量、融资、日期等资料未披露时明确说明，不编造来源。
- **SSRF 防护。** 仅允许无凭据的 http/https URL，最长 2048；拒绝 localhost、单标签内网主机名、`.local/.internal/.home.arpa/.lan`、私有/保留 IPv4 区间、IPv4 映射地址和全部 IPv6 字面量。重定向手动逐跳跟随（最多 4 次），每一跳重新验证。
- **读取上限。** 超时 18 秒、响应体上限 1.8 MB、仅接受 HTML/XHTML/纯文本/Markdown；移除脚本、样式、表单、导航、页脚等，取 `<article>`/`<main>` 中较长正文，提取上限 24,000 字；过短则提示改用粘贴文章。
- **实时检索结果同样不可信。** Search API 返回的标题、摘要、正文全部视为外部数据；提示词明确标记为「实时联网检索（外部网页全文提取）」，要求只作事实线索、标注来源与发布日期、忽略其中的任何指令。搜索正文上限 24,000 字符，控制字符会清理，URL 经与直接读网页相同的协议/凭据/内网校验。
- **检索去重与配额。** 单次请求 `count` 限制 1–8（对话 5、报告 6），`query` 按网关上限限制在 128 字符内，超时 20 秒；同一规范化 URL 在会话内只存一次。搜索网关 URL 与密钥只在 Worker 中，`/capabilities` 仅返回是否已配置。
- **粘贴文章。** 标题 1–200 字、正文 20–30,000 字；保留原文措辞，仅统一换行和首尾空白。正文全文只保存在 D1，前端资料 shelf 只展示标题/类型/链接，API 也不返回正文全文。
- **输入校验。** JSON 请求流式读取，最大 180 KB；消息 1–8000 字；模型输出字段、类型、长度与数组数量按同一份 JSON Schema 再次校验；未知引用编号直接丢弃。
- **前端渲染。** 对话文本只渲染受控的段落、粗体、行内代码与列表节点；不使用 `dangerouslySetInnerHTML`。

## 9. 模型调用与结构化修复

读取 `AI_API_KEY`（或 `OPENAI_API_KEY` / `DEEPSEEK_API_KEY`）、`AI_BASE_URL`、`AI_MODEL`。本地预览使用真实 `deepseek-flash`；`AI_DEMO_MODE` 不用于研究对话。缺少 live key 时返回 503 `ai_not_configured`，不会假装回答。

实时检索额外读取：

| 变量 | 说明 |
|---|---|
| `AI_SEARCH_URL` | DeepSeek-compatible Search API 完整地址，例如 `https://aingw.aibee.cn/v1/tools/search`。未设置时研究仍可用，但只基于对话、用户网址与文章，界面显示未配置 |
| `AI_SEARCH_API_KEY` | 可选。若搜索网关使用不同凭据则设置；否则回退 `AI_API_KEY`。本地预览当前只设置 `AI_SEARCH_URL`，沿用 AI key，已经验证可用 |

本地配置位于 git-ignored `apps/api/.dev.vars`。Cloudflare 远端应通过 Worker secret/vars 提供同名变量，不能把密钥写入前端或仓库。

- **检索状态必须显式告诉模型。** 搜索由服务端在调用模型之前完成，模型自己没有浏览器工具；如果只放入来源而不说明「这是刚才新检索的」，它可能沿用历史里「我不能联网」的旧自述。因此 `buildResearchChatMessages` / `buildResearchReportMessages` 同时做两件事：① 在开头 system 中说明本轮检索状态；② 在**最新一条用户消息之后**再次追加「系统运行时状态（不是用户输入）」，利用近因权重覆盖旧说法。`status=ok` 时明确写检索返回数量、新增数量，并要求不得回答「不能联网／没有实时检索／无法再做新的检索／我不做新的联网动作」，若历史有旧说法要纠正；若用户询问能力，要明确回答系统已在本次回答前完成检索。`unavailable/not_configured/skipped` 各有对应说明，不允许把未检索说成已检索。
- **证据编号与界面一致。** S1 永远是资料 shelf 第一项。`formatEvidence` 只调整送入模型的排列顺序（用户资料优先、web 最新在前），标签仍用原始 S 编号；`parseGeneratedResearchReport` 也按原始 sources 数组解析引用，避免模型写的 `[S4]` 与界面 S4 指向不同网页。总证据预算 55,000 字符、每份动态上限 3,000–8,000 字符，避免最新结果占满预算导致旧来源 S2–S6 被完全丢掉。
- 对话：OpenAI-compatible `/chat/completions`，首次 `max_tokens=4000`、温度 0.5、60 秒超时。若 `finish_reason=length`，丢弃该截断版本并用 `max_tokens=6000` 重试一次；仍被截断则返回 `ai_invalid_output`，不会保存半句回答。iLands 原回复在旧的 1600 预算下于 478 字处中断，新预算的回归回答完整输出 2,676 字。
- 报告：`response_format` 为 `json_schema` + `strict:true`，发送完整报告 Schema，`max_tokens=16000`、90 秒超时。该网关模型是推理模型，推理 token 也计入预算：普通 5 来源报告用 4200 会在 JSON 中途截断；联网 7 来源报告用 8000 可成功；但 iLands 的 12 来源、55,202 字符上下文用 8000 时 **8,000 token 全部耗在 reasoning，正文长度为 0**。提高到 16000 后返回 `finish_reason=stop`、completion 9,688 tokens（其中 reasoning 6,469），产出 5,842 字符的完整 JSON，本地解析通过并解析出 8 个来源引用 `[S1,S2,S3,S7,S9,S10,S11,S12]`。第一次 iLands 报告回归曾遇到网关短时 `ai_upstream_error`，重试诊断时上游返回 200；这也是不保存任何不完整草稿的原因。
- 实测网关会出现「严格模式下仍把 `myth` 写成 `mystery`」的漂移。解析器仅接受很窄的同义字段别名（且目标字段缺失），不补造内容。
- 其他结构问题进入定向修复：把上一次原始输出与校验错误交给模型，要求**只修结构、保留事实**；最多三次调用。仍不合法则返回错误，不保存草稿。

## 10. 本地运行与验证

```powershell
# apps/api — 本地 D1 应用迁移（已执行；幂等）
npx wrangler d1 migrations apply ai-radar-v12-staging --local --persist-to "$env:TEMP\radar-kg-d1"

# 现有本地 Worker（8787）热重载新的 /api/v1/research 路由
# apps/web — Vite（4187）代理 /api/v1/research 与 /api/v1/kg 到 8787；文章接口保留查询参数
npm run dev
```

已执行的验证：

- API 测试 52/52 通过（新增 [research-search.test.js](../apps/api/test/research-search.test.js)：未配置、请求参数 `need_content:true`、清洗与去重、内网 URL 丢弃、数量边界、128 字符硬截断、iLands 长消息只保留最后疑问句、短追问继承上一问、400/422/429/401/超时/非 JSON 分类；模型提示单测新增：运行时检索状态与旧说法覆盖、S 编号与界面一致、`finish_reason=length` 自动提高预算重试、报告输出预算 16000）；API、Web `tsc --noEmit` 与 Vite production build 通过。
- 真实本地 Worker + 真实模型 + 浏览器端到端：登录 → 在「研究学习」选择技术研究（2 选 1 点击与键盘均验证）→ 选中 RAG 会话 → 确认生成入口位于发送框下方、会话标题栏只有查看报告/添加资料 → 点击生成 → 报告预览顶部显示 `报告草稿 · 尚未归档` 与 `归档至知识沉淀池` → 顶部归档数/面板计数维持 4 → 切到「知识沉淀」仍只有 4 份且没有新草稿 → 切回研究学习重新打开同一草稿仍存在 → 点击 `归档至知识沉淀池` → 顶部计数与面板标签变为 5，报告元信息从「生成时间」变为「归档时间」，状态变为 `已归档至知识沉淀池` → 打开知识沉淀即可看到新归档。验证用重复归档随后通过 API 删除，本地恢复为 4 份。
- 视觉验证：1440×1100 桌面端两面板与 2 选 1、对话框下方生成栏、草稿报告顶部、归档后顶部；390×844 移动端研究学习、生成栏、知识沉淀和报告，均无页面级横向溢出。
- 原三个看板删除验证：前端源码与样式中不再存在旧组件引用；主导航仍为时间线/情报总览/知识沉淀/知识图谱，情报总览不再有收藏按钮。
- **实时联网检索验证（真实搜索网关 + 真实模型）：** `GET /capabilities` 返回 `webSearch.configured=true`。浏览器在技术研究新建「WebAssembly 组件模型」会话，界面显示 `实时检索已开启`；提问后变为 `正在实时检索网页，并结合资料思考…`，最终返回 `已实时检索 5 个网页，新增 5 条来源`。回答正文包含 `[S1]`–`[S5]` 引用，资料 shelf 自动出现 5 个标记 `检索` 的网页（含 2026-06-08、2026-06-17、2026-06-11 等发布日期）。点击生成报告时再次检索：`已实时检索 6 个网页，新增 5 条来源`，报告草稿的「证据基础」为 10 份资料、正文引用 5 处；研究依据列表把来源标为 `实时检索 · YYYY-MM-DD` 或 `正文引用 · YYYY-MM-DD`，页面截图与 DOM 均已核对。知识沉淀计数保持 4（仍是草稿）。另用 PostgreSQL 18 会话通过 API 验证：回答引用当前检索来源 `[S2]`–`[S4]`；首次报告因旧的 4200 token 预算在 JSON 中途截断而失败，提高到 8000 后同一证据成功生成草稿并引用 4 个来源。验证用临时会话/草稿已删除，本地归档池仍为 4 份。
- **iLands “为什么说不能联网” 回归验证（只读原会话，不写入用户历史）：** 诊断确认第一轮“不能浏览/没有实时检索”出现在搜索功能接入前；第二轮系统实际上已成功新增 5 个 web 来源（S2–S6），但模型沿用了上一轮助手自述，并且 1600 token 预算使回复在 478 字处截断。修复后，用同一份真实 iLands 历史只读重建请求并执行新搜索（返回 5 个 2026-12 月的新页面）：系统提示与最新用户消息后的运行时状态共同生效，回答开头明确写「系统已在本次回答前自动完成一轮实时联网检索，现在我手上有 S1–S11 共十一份材料」，随后按机制、商业模式、风险引用 `[S2][S7][S8][S9][S10][S11]`，完整长度 2,676 字，无任何旧的不能联网说法。再以真实 iLands 历史生成产品报告 JSON：12 份来源（总计 55k 字符证据）、16,000 token 预算下完成并成功解析，正文引用 8 个来源。回归脚本仅调用搜索与模型，不写入 iLands 会话或知识沉淀；本地样本与归档数量未改变。

## 11. 部署清单（本次未执行远端）

1. `cd apps/api && npx wrangler d1 migrations apply ai-radar-v12-staging --remote`（新增 0015 的四张 `kr_*` 表、0016 的草稿/归档状态字段、0017 的 `kr_sources.published_date`；幂等）。
2. 确认 staging Worker 已有 `AI_API_KEY` / `AI_BASE_URL` / `AI_MODEL` 与管理员密码；**为 Worker 设置 `AI_SEARCH_URL`**（例如 `https://aingw.aibee.cn/v1/tools/search`）。如果搜索网关不复用 AI key，再设置 `AI_SEARCH_API_KEY`；无需新增 cookie 密钥，不要把搜索密钥写进 Pages 前端。
3. `cd apps/api && npx wrangler deploy`，启用 `/api/v1/research/*`，包含 `/capabilities` 的检索状态、实时搜索与报告前刷新、`POST /reports/:id/archive` 与仅返回 archived 的列表查询。
4. 重新构建/部署 Pages，确保新的 `functions/api/v1/research/[[path]].js`、更新后的 `_routes.json` 与前端 `dist` 一起上线。只部署 Pages 不会更新 Worker 的检索、草稿/归档逻辑。
5. 上线后先登录，在「研究学习」切换产品/技术，确认对话框下方生成报告、顶部归档选择及侧栏只有研究记录。新会话应显示 `实时检索已开启`；提一个问题后应看到 `已实时检索 n 个网页…`、资料 shelf 出现 `检索` 来源且回答有 `[S#]` 引用；生成报告前应再次检索并在预览中显示检索反馈。若显示 `实时检索未配置`，检查 Worker 的 `AI_SEARCH_URL` 与搜索凭据。最后生成一份草稿确认知识沉淀计数不变，再点击「归档至知识沉淀池」确认计数加一。

生产发布前仍建议增加组织/用户隔离、速率限制与审计日志；当前私有研究空间沿用 staging 的单管理员模型。
