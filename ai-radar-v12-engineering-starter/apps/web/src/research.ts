export type ResearchKind = 'product' | 'technology';

export type ProductFigureSection = 'overview' | 'problem' | 'targetUsers' | 'coreFeatures' | 'businessModel' | 'differentiation' | 'strengthsAndRisks' | 'conclusion';
export type TechnologyFigureSection = 'overview' | 'problem' | 'coreIdea' | 'principles' | 'keyConcepts' | 'applications' | 'limitations' | 'misconceptions' | 'takeaways';
export type ResearchReportFigure = { sourceId: string; section: ProductFigureSection | TechnologyFigureSection; caption: string };

export type ProductResearchReport = {
  title: string;
  subject: string;
  oneLiner: string;
  overview: string;
  problem: { statement: string; context: string };
  targetUsers: { segment: string; need: string }[];
  coreFeatures: { name: string; description: string }[];
  businessModel: { summary: string; revenueStreams: string[] };
  differentiation: string[];
  strengths: string[];
  risks: string[];
  conclusion: string;
  openQuestions: string[];
  tags: string[];
  sourceIds: string[];
  figures: ResearchReportFigure[];
};

export type TechnologyLearningOutcome = {
  title: string;
  subject: string;
  oneLiner: string;
  overview: string;
  problem: string;
  coreIdea: string;
  principles: { name: string; explanation: string }[];
  keyConcepts: { term: string; explanation: string }[];
  applications: { scenario: string; value: string }[];
  limitations: string[];
  misconceptions: { myth: string; reality: string }[];
  takeaways: string[];
  nextQuestions: string[];
  tags: string[];
  sourceIds: string[];
  figures: ResearchReportFigure[];
};

export type ResearchReportData = ProductResearchReport | TechnologyLearningOutcome;

export type ResearchSourceKind = 'url' | 'article' | 'web' | 'attachment' | 'image';

export type ResearchSource = {
  id: string;
  kind: ResearchSourceKind;
  title: string;
  url: string | null;
  excerpt: string;
  publishedDate: string | null;
  createdAt: string;
  /** Present for user-uploaded attachments and screenshots. */
  fileName?: string;
  mimeType?: string;
  size?: number;
  /** Committed images use a semantic <=8-character name; pending items use their original filename. */
  displayName?: string;
};

export const isAttachmentSource = (source: Pick<ResearchSource, 'kind'>) => source.kind === 'attachment' || source.kind === 'image';

export function sourceKindLabel(kind: ResearchSourceKind) {
  return kind === 'url' ? '网页' : kind === 'article' ? '文章' : kind === 'web' ? '检索' : kind === 'image' ? '图片' : '附件';
}

export type WebSearchInfo = {
  status: 'ok' | 'unavailable' | 'not_configured' | 'skipped';
  query?: string;
  resultCount?: number;
  addedCount?: number;
  reason?: 'search_unavailable' | 'search_invalid_response' | 'search_rejected' | 'search_rate_limited' | 'search_auth_failed' | 'search_timeout';
};

export type ResearchMessage = { id: string; role: 'user' | 'assistant'; content: string; createdAt: string; attachments?: ResearchSource[] };
export type ReportStatus = 'draft' | 'archived';
export type ResearchReportSummary = { id: string; title: string; status: ReportStatus; archivedAt: string | null; createdAt: string };

export type ResearchSessionSummary = {
  id: string;
  kind: ResearchKind;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  sourceCount: number;
  reportCount: number;
  archivedCount: number;
  lastMessage: string | null;
};

export type ResearchSession = {
  id: string;
  kind: ResearchKind;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ResearchMessage[];
  sources: ResearchSource[];
  /** Files physically uploaded to the composer but not yet sent with a turn; not history/sources yet. */
  pendingAttachments: ResearchSource[];
  reports: ResearchReportSummary[];
};

export type StoredReport = {
  id: string;
  sessionId: string | null;
  kind: ResearchKind;
  title: string;
  subject: string;
  oneLiner: string;
  data: ResearchReportData;
  sources: ResearchSource[];
  citedSourceIds: string[];
  status: ReportStatus;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export const RESEARCH_KINDS: ResearchKind[] = ['product', 'technology'];

export const KIND_META: Record<ResearchKind, {
  label: string; noun: string; reportLabel: string; toneClass: string; short: string; tagline: string;
}> = {
  product: {
    label: '产品研究', noun: '产品', reportLabel: '产品研究报告', toneClass: 'tone-product', short: '产品',
    tagline: '把产品聊透，留下可复用的判断。',
  },
  technology: {
    label: '技术研究', noun: '技术', reportLabel: '技术研究报告', toneClass: 'tone-technology', short: '技术',
    tagline: '把原理学明白，留下可复述的成果。',
  },
};

export class ResearchApiError extends Error {
  code: string;
  status: number;
  warnings: { url: string; error: string }[];
  constructor(code: string, status: number, warnings: { url: string; error: string }[] = []) {
    super(code);
    this.name = 'ResearchApiError';
    this.code = code;
    this.status = status;
    this.warnings = warnings;
  }
}

const ERROR_TEXT: Record<string, string> = {
  invalid_url: '链接格式不正确，请输入以 http:// 或 https:// 开头的完整网址。',
  blocked_url: '出于安全考虑，不能读取本机或内网地址。请换一个公开网页。',
  source_fetch_failed: '这个网页暂时无法访问（可能需要登录或拒绝自动读取）。可以复制正文，改用「粘贴文章」导入。',
  source_unreadable: '页面里没有读到足够的正文（可能由 JavaScript 动态渲染）。可以复制正文，改用「粘贴文章」导入。',
  unsupported_content_type: '这个链接不是网页或文本内容，暂时无法读取。请改用「粘贴文章」。',
  payload_too_large: '页面或文章内容过大，请缩短后再试。',
  invalid_article: '请填写文章标题，并粘贴 20–30,000 字的正文。',
  invalid_title: '请填写 1–120 字的研究主题。',
  invalid_message: '请输入 1–8000 字的内容。',
  invalid_source_kind: '资料类型不正确。',
  invalid_attachment: '文件为空、已损坏，或是暂不支持的图片格式。请选择 PNG、JPG、WebP、GIF 截图或其他普通文件。',
  attachment_too_large: '单个附件或截图不能超过 8 MB，请压缩后重试。',
  attachments_unavailable: '当前线上版本尚未启用附件与图片上传，仍可正常使用文字、链接、资料、AI 对话和报告。',
  attachments_limit_reached: '本次研究最多上传 20 个附件或截图。',
  attachments_quota_exceeded: '本次研究的附件总大小已达 64 MB 上限。',
  attachment_not_found: '这份附件已不存在。',
  attachment_in_use: '已经随消息发送的附件和图片会保留在会话历史中，不能撤回。',
  attachment_not_pending: '有附件尚未上传完成、已被移除或已经发送，请重新选择后发送。',
  invalid_attachments: '附件选择无效，请重新选择要随消息发送的附件或图片。',
  ai_not_configured: 'AI 研究服务尚未配置，请联系管理员检查模型密钥。',
  ai_demo_unavailable: '当前是本地演示模式；研究对话与报告需要连接真实模型。',
  ai_timeout: 'AI 响应超时，请稍后重试。你的输入仍然保留着。',
  ai_upstream_error: 'AI 服务暂时不可用，请稍后重试。',
  ai_unavailable: '无法连接 AI 服务，请检查网络后重试。',
  ai_invalid_response: 'AI 返回了无法识别的响应，请重试。',
  ai_invalid_output: 'AI 没能整理出合格的结构化内容，请再试一次；对话与资料都已保留。',
  nothing_to_synthesize: '先和 AI 讨论几句，或添加一份资料，再生成报告。',
  session_not_found: '这次研究记录不存在或已被删除，请新建一项研究。',
  report_not_found: '这份报告不存在或已被删除。',
  report_not_editable: '只有尚未归档的报告草稿可以修改；已归档报告是只读快照。',
  invalid_report: '报告内容未通过校验：请检查必填栏目是否为空、条目数量是否足够、标签是否至少保留 2 个。',
  unauthorized: '登录状态已过期，请重新登录。',
  research_not_configured: '知识沉淀服务还没有完成数据库配置。',
  admin_unavailable: '尚未配置管理员密码，暂时无法使用研究工作台。',
  too_many_requests: '操作太频繁，请稍后再试。',
  request_failed: '操作失败，请稍后重试。',
};

export function researchErrorText(error: unknown, fallback = '操作失败，请稍后重试。') {
  if (error instanceof ResearchApiError) return ERROR_TEXT[error.code] ?? fallback;
  return ERROR_TEXT[typeof error === 'string' ? error : ''] ?? fallback;
}

export async function researchApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch('/api/v1/research' + path, {
      ...init,
      cache: 'no-store',
      headers: { ...(init.body ? { 'content-type': 'application/json' } : {}), ...(init.headers ?? {}) },
    });
  } catch { throw new ResearchApiError('network_unavailable', 0); }
  let payload: any = null;
  try { payload = await response.json(); } catch { /* handled below */ }
  if (!response.ok) {
    const code = typeof payload?.error === 'string' ? payload.error : response.status === 401 ? 'unauthorized' : 'request_failed';
    throw new ResearchApiError(code, response.status, Array.isArray(payload?.warnings) ? payload.warnings : []);
  }
  return payload as T;
}

/** Raw binary upload (not JSON): file bytes are the request body and the filename travels in the query string. */
export async function uploadResearchAttachment(sessionId: string, file: File, filename = file.name || '未命名附件'): Promise<{ item: ResearchSource; duplicate?: boolean }> {
  let response: Response;
  try {
    response = await fetch(`/api/v1/research/sessions/${encodeURIComponent(sessionId)}/attachments?filename=${encodeURIComponent(filename)}`, {
      method: 'POST', cache: 'no-store', body: file, headers: { 'content-type': file.type || 'application/octet-stream' },
    });
  } catch { throw new ResearchApiError('network_unavailable', 0); }
  let payload: any = null;
  try { payload = await response.json(); } catch { /* handled below */ }
  if (!response.ok || !payload?.item) throw new ResearchApiError(typeof payload?.error === 'string' ? payload.error : response.status === 401 ? 'unauthorized' : 'request_failed', response.status);
  return payload as { item: ResearchSource; duplicate?: boolean };
}

/** Withdraw a pending composer file before it has been sent; committed history cannot be removed here. */
export async function removeResearchAttachment(sessionId: string, attachmentId: string): Promise<void> {
  await researchApi(`/sessions/${encodeURIComponent(sessionId)}/attachments/${encodeURIComponent(attachmentId)}`, { method: 'DELETE' });
}

export function researchDate(value: string, withTime = false) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat('zh-CN', withTime
    ? { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }
    : { year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

/** Build a readable Markdown export from the structured fields. */
export function reportToMarkdown(report: StoredReport) {
  const lines: string[] = [`# ${report.title}`, '', `> ${report.oneLiner}`, ''];
  const cited = new Map<string, number>();
  report.sources.forEach((source, index) => { if (report.citedSourceIds.includes(source.id)) cited.set(source.id, index + 1); });
  const cite = (ids: string[]) => ids.map(id => cited.get(id)).filter(Boolean).map(index => `[S${index}]`).join(' ');
  if (report.kind === 'product') {
    const data = report.data as ProductResearchReport;
    lines.push('## 产品概览', '', data.overview, '', '## 核心问题', '', `**问题陈述**　${data.problem.statement}`, '', data.problem.context, '');
    lines.push('## 目标用户', '', ...data.targetUsers.map(item => `- **${item.segment}**：${item.need}`), '');
    lines.push('## 核心功能', '', ...data.coreFeatures.flatMap(item => [`### ${item.name}`, '', item.description, '']));
    lines.push('## 商业模式', '', data.businessModel.summary, '', ...(data.businessModel.revenueStreams.length ? data.businessModel.revenueStreams.map(item => `- ${item}`) : ['- 暂未识别到可确认的收入来源']), '');
    lines.push('## 差异与壁垒', '', ...data.differentiation.map(item => `- ${item}`), '', '## 优势', '', ...data.strengths.map(item => `- ${item}`), '', '## 风险与短板', '', ...data.risks.map(item => `- ${item}`), '');
    lines.push('## 综合判断', '', data.conclusion, '', '## 待验证的问题', '', ...data.openQuestions.map(item => `- ${item}`), '');
    if (report.citedSourceIds.length) lines.push(`> 报告引用：${cite(report.citedSourceIds)}`, '');
  } else {
    const data = report.data as TechnologyLearningOutcome;
    lines.push('## 它是什么', '', data.overview, '', '## 为什么出现', '', data.problem, '', '## 核心思想', '', data.coreIdea, '');
    lines.push('## 关键机制', '', ...data.principles.flatMap(item => [`### ${item.name}`, '', item.explanation, '']));
    lines.push('## 必懂概念', '', ...data.keyConcepts.map(item => `- **${item.term}**：${item.explanation}`), '');
    lines.push('## 真实应用', '', ...data.applications.map(item => `- **${item.scenario}**：${item.value}`), '', '## 局限与边界', '', ...data.limitations.map(item => `- ${item}`), '');
    lines.push('## 常见误解', '', ...data.misconceptions.flatMap(item => [`- **误解**：${item.myth}`, `  - **更准确的理解**：${item.reality}`]), '');
    lines.push('## 学习成果', '', ...data.takeaways.map(item => `- ${item}`), '', '## 继续探索', '', ...data.nextQuestions.map(item => `- ${item}`), '');
    if (report.citedSourceIds.length) lines.push(`> 报告引用：${cite(report.citedSourceIds)}`, '');
  }
  const figures: ResearchReportFigure[] = Array.isArray(report.data.figures) ? report.data.figures : [];
  if (figures.length) {
    lines.push('## 报告配图', '');
    figures.forEach((figure, index) => {
      const sourceIndex = report.sources.findIndex(source => source.id === figure.sourceId);
      if (sourceIndex < 0) return;
      const source = report.sources[sourceIndex];
      lines.push(`### 图 ${index + 1} · [S${sourceIndex + 1}] ${source.displayName || source.title}`, '', figure.caption, '');
    });
  }
  if (report.sources.length) {
    lines.push('## 研究依据', '');
    report.sources.forEach((source, index) => {
      const marker = cited.has(source.id) ? ` · 正文引用 [S${index + 1}]` : '';
      const kindLabel = source.kind === 'url' ? '网页资料' : source.kind === 'article' ? '粘贴文章' : source.kind === 'attachment' ? '上传附件' : source.kind === 'image' ? '上传截图' : '实时检索';
      const linked = Boolean(source.url && !source.url.startsWith('/api/v1/research/attachments/'));
      lines.push(`${index + 1}. ${linked ? `[${source.title}](${source.url})` : source.title}（${kindLabel}${marker}）`);
    });
    lines.push('');
  }
  lines.push(`> 由 AI Radar 知识沉淀池导出 · ${researchDate(report.createdAt, true)}`, '');
  return lines.join('\n');
}
