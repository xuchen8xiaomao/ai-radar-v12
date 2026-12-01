# 来源目录与采集健康

## 首批中文来源

2026-12-01 使用采集器的 User-Agent 和 Accept 请求公开订阅，并用采集器解析下载的原始内容。日期统一为 UTC。

| 来源 | 配置 | 验证 |
| --- | --- | --- |
| [雷峰网 AI](https://www.leiphone.com/us/rss) | 启用 `leiphone-ai` | AI 频道 HTTP 200 RSS。样本约 3.17 MB，原 3 MB 上限会截断 XML。调整到有界的 5 MB 后可解析 15 篇。 |
| [量子位](https://www.qbitai.com/feed) | 启用 `qbitai` | 官网 `/feed` 返回 HTTP 200 RSS，可解析 10 篇。 |
| [36氪](https://www.36kr.com/rss-center) | 启用 `36kr` | `36kr.com/feed-article` 与综合订阅返回 HTML。使用 `www.36kr.com/feed-article`，HTTP 200 RSS，可解析 15 篇。此源包含综合商业报道。 |
| [亿邦动力](https://www.ebrun.com/rss/) | 待验证 `ebrun-b2b`，默认关闭 | 官方 B2B XML 返回 HTTP 200、声明 GBK，现有解析器无法直接读取。手动解码后样本多为旧文。替代方案是从官方订阅中心另选持续更新、适合产业 AI 的频道，确认日期、编码及运行环境可用后再启用。 |

现有 8 个英文来源继续使用原配置。运行环境的实际采集结果以健康记录为准。

## 接口

- `GET /api/v1/sources` 从 D1 返回来源名称、语言、启用状态、待验证原因、最近尝试与最近成功时间。来源在首个启用了健康上报的采集运行后登记。已有来源会继续显示。
- `GET /api/v1/articles?source_id=leiphone-ai&source_id=qbitai` 匹配任一选中来源，在服务端先筛选再取最新 50 篇（Pages 的默认上限）。首页的语言、关键词和收藏条件继续应用于已返回的文章。
- `GET /api/v1/source-checks?source_id=qbitai&limit=20&offset=0` 返回该来源的采集历史。按时间倒序，默认 20 条，每页最多 50 条，可递增 `offset` 翻页。
- 采集器经现有授权，在文章入库前上报一批记录。每个启用来源每次运行记录一条，包含完成时间、状态、有效文章数和简短错误码。篇数在跨来源去重和 D1 写入前计算。全来源失败也会上报并保留产物，工作流仍以失败结束。待验证来源展示状态和原因，直到启用时才会开始产生记录。
- Actions 产物中的 `collector-output.sources.json` 与上报字段对应，dry-run 也会生成。Pages 仅转发三个公开读取接口。

## Staging 部署和验收

1. 审核 API、采集器、Web 三个变更，依序发布。将迁移先应用到 **V1.2 staging D1**。从外层工程的 `apps/api` 目录运行 `npx wrangler d1 migrations list ai-radar-v12-staging --remote` 确认目标与待应用版本，再运行 `npx wrangler d1 migrations apply ai-radar-v12-staging --remote`。历史记录为空时，Wrangler 也会登记幂等的初始迁移。
2. 从同一目录以已有的 staging 部署权限运行 `npx wrangler deploy`，检查 Worker 的 `/api/v1/health` 和 `/api/v1/sources` 均返回 200。仓库现有的 staging API 自动部署会在相应改动合入 main 时触发，且包含既有的凭据写入步骤。若本次发布要求跳过该步骤，发布负责人需先安排代码部署路径，仅部署 Worker 代码并沿用已配置的凭据。
3. 采集器变更合入后，在 **Collect AI Radar V1.2 (staging)** 先以 `dry_run=true` 运行，核对健康产物。经 staging 验收授权后，再从 main 运行一次 `dry_run=false`，确认日志里的健康上报和文章入库均成功。启用采集步骤之前，Worker 必须已支持健康写入。
4. 通过既有 Cloudflare Pages staging 流程发布 Web，检查 Pages 上的来源列表和历史接口。首页同时勾选两家来源，应只显示这两家的文章，清空后恢复全量最新资讯。选较少更新的来源，验证最近 50 篇之外该来源的文章也能检索到。展开「来源健康」，确认成功、失败、待验证和最近成功时间均与 API 一致。
5. 在已有成功记录的 staging 来源发生下一次采集失败时，验证最近状态变为失败、篇数为 0，且最近成功时间仍显示上一条成功时间。该场景也由本地 API 回归测试覆盖。

## 本地检查

在外层工程目录运行 `python -m unittest discover -s apps/collector`。在 `apps/api` 运行 `npm test` 和 `npm run typecheck`。在 `apps/web` 运行 `node --test test/articles.test.js` 和 `npm run build`。
