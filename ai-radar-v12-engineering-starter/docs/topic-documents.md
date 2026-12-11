# 专题文档 staging 验收

1. 在 staging D1 应用 `0003_topic_documents.sql`。
2. 在 staging Worker `ai-radar-v12-preview-api` 的 Cloudflare 控制台配置 Worker secret `TOPIC_DOCUMENTS_PASSWORD`。用密码管理器生成至少 32 个随机字符并私下保存。登录使用这个共享密码，会话八小时有效。更换密码会使已有会话失效。
3. 部署 staging Worker 和 Pages，确认 Pages 的 `PREVIEW_API` 绑定指向上述 staging Worker。打开 `/topics`。在无痕窗口验证列表、按 ID 读取和新增在登录前均返回 401。未配置 Worker secret 时文档接口返回 503。
4. 登录后，分别保存「世界模型」和「Physical AI」的测试文档。刷新网页，从列表重新打开，核对换行和全文。确认两专题的列表互不混杂。正文以纯文本保存，单篇最多 512 KiB。
