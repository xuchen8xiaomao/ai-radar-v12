import { completeResearch, type ResearchAiError } from './research-ai.ts';
import { isCanonicalDisplayName, normalizeDisplayName, type KnowledgeAiConfig } from './knowledge-ai.ts';

export type GithubTriageRepo = {
  repoId: string;
  fullName: string;
  description: string;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  createdAt: string;
  sourceKeys: string[];
};

export type GithubTriageCategory = 'concept' | 'technology' | 'product';
export type GithubTriageItem = {
  repoFullName: string;
  aiRelated: boolean;
  name: string;
  category: GithubTriageCategory | 'none';
  summary: string;
  importance: number;
  attributes: string[];
  reason: string;
};
export type GithubAiError = ResearchAiError | 'ai_invalid_output';
export type GithubTriageResult =
  | { ok: true; items: GithubTriageItem[]; invalidRepoNames: string[]; provider: { mode: 'live'; model: string } }
  | { ok: false; error: GithubAiError };

const triageItemSchema = {
  type: 'object', additionalProperties: false,
  required: ['repoFullName', 'aiRelated', 'name', 'category', 'summary', 'importance', 'attributes', 'reason'],
  properties: {
    repoFullName: { type: 'string', minLength: 1, maxLength: 140, description: '必须原样返回输入的 owner/repo' },
    aiRelated: { type: 'boolean', description: '该仓库是否直接涉及人工智能/LLM/Agent/机器学习' },
    name: { type: 'string', maxLength: 80, description: '知识图谱规范名；不相关时为空字符串' },
    category: { type: 'string', enum: ['concept', 'technology', 'product', 'none'] },
    summary: { type: 'string', maxLength: 1600, description: '中文两段简介；不相关时为空字符串' },
    importance: { type: 'integer', minimum: 0, maximum: 100, description: '时间线重要性权重 45–96；不相关时为 0' },
    attributes: { type: 'array', maxItems: 10, items: { type: 'string', minLength: 1, maxLength: 40 } },
    reason: { type: 'string', minLength: 1, maxLength: 360, description: '一句话说明入选、跳过或不相关的原因' },
  },
} as const;

export const GITHUB_AI_TRIAGE_SCHEMA = {
  type: 'object', additionalProperties: false, required: ['items'],
  properties: { items: { type: 'array', minItems: 1, maxItems: 12, items: triageItemSchema } },
} as const;

function normalizeSpace(value: string) {
  return value.normalize('NFKC').replace(/\s+/g, ' ').trim();
}

function parseJsonObject(input: unknown): Record<string, unknown> | null {
  let value = input;
  if (typeof input === 'string') {
    const trimmed = input.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
    try { value = JSON.parse(trimmed); } catch {
      const first = trimmed.indexOf('{'); const last = trimmed.lastIndexOf('}');
      if (first < 0 || last <= first) return null;
      try { value = JSON.parse(trimmed.slice(first, last + 1)); } catch { return null; }
    }
  }
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function normalizeAttributes(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > 20) return null;
  const result: string[] = [];
  const seen = new Set<string>();
  for (const value of raw) {
    if (typeof value !== 'string') return null;
    const attribute = normalizeSpace(value).replace(/^#+/, '').trim();
    if (!attribute || attribute.length > 40) return null;
    const key = attribute.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (result.length < 8) result.push(attribute);
  }
  return result;
}

/** Strict local validation of the model's triage array. Invalid related entries reject only themselves. */
export function parseGithubTriageItems(input: unknown): { items: GithubTriageItem[]; invalidRepoNames: string[] } | null {
  const parsed = parseJsonObject(input);
  if (!parsed || !Array.isArray(parsed.items)) return null;
  const items: GithubTriageItem[] = [];
  const invalidRepoNames: string[] = [];
  for (const raw of parsed.items) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
    const row = raw as Record<string, unknown>;
    if (typeof row.repoFullName !== 'string' || !row.repoFullName.trim() || typeof row.aiRelated !== 'boolean' || typeof row.reason !== 'string') continue;
    const repoFullName = normalizeSpace(row.repoFullName);
    const reason = normalizeSpace(row.reason).slice(0, 360) || '模型未说明原因';
    if (!row.aiRelated) {
      items.push({ repoFullName, aiRelated: false, name: '', category: 'none', summary: '', importance: 0, attributes: [], reason });
      continue;
    }
    const rawName = typeof row.name === 'string' ? normalizeDisplayName(row.name) : '';
    const category = row.category;
    const rawSummary = typeof row.summary === 'string' ? row.summary.replace(/\r\n?/g, '\n').trim() : '';
    const rawImportance = row.importance;
    const attributes = normalizeAttributes(row.attributes);
    const valid = isCanonicalDisplayName(rawName)
      && (category === 'concept' || category === 'technology' || category === 'product')
      && rawSummary.length >= 30 && rawSummary.length <= 1600
      && typeof rawImportance === 'number' && Number.isInteger(rawImportance) && rawImportance >= 1 && rawImportance <= 100
      && attributes !== null && attributes.length >= 1;
    if (!valid) { invalidRepoNames.push(repoFullName); continue; }
    items.push({
      repoFullName, aiRelated: true, name: rawName, category: category as GithubTriageCategory, summary: rawSummary,
      importance: Math.min(96, Math.max(45, rawImportance)), attributes: attributes!, reason,
    });
  }
  return { items, invalidRepoNames };
}

export function buildGithubTriageMessages(options: { repos: GithubTriageRepo[]; existingNames: string[]; today: string }) {
  const system = [
    '你是 AI Radar 的 GitHub 情报编辑。你会收到一批当日 GitHub 榜单仓库的元数据，请判断每个仓库是否直接涉及人工智能，并把值得沉淀的项目转成知识图谱词条。',
    `今天是 ${options.today}。`,
    '',
    '## 判断标准',
    '1. aiRelated=true：仓库的核心用途直接是 AI/LLM/Agent/机器学习，例如 Agent 产品、Coding Agent、Agent Skills、Agent Harness、LLM 推理运行时、AI 搜索/抓取/数据基础设施、AI 开发方法或协议。',
    '2. aiRelated=false：与 AI 无关的通用开发库、算法教程、面试资料、Awesome 列表、纯学习资源合集、普通自动化或仅出现营销热词但无 AI 核心的项目。n8n 这类通用自动化平台若只是附带 AI 能力，应按其是否值得成为独立 AI 词条谨慎判断；MarkItDown 这类明确服务 LLM/RAG 的数据预处理工具可以视为 AI 上下游基础设施，但摘要必须说明其定位。',
    '3. 每个仓库最多输出一个词条，不把同一项目拆成多个名字。纯教程、纯 Prompt 合集、只是收集链接的仓库通常不单独建词条。',
    '',
    '## 已有词条与查重（非常重要）',
    `以下是时间线已有的 ${options.existingNames.length} 个词条名称：${options.existingNames.join('、')}`,
    '只有当仓库主要讲的是上方列表里确实存在的词条本身、同义词、别名、子集或仅仅实现了已有概念时，name 才直接输出那个已有词条的规范名称，category 与其保持一致；系统会识别并跳过，不会重复入库。不要为了避开重名而创造新词，也绝对不要声称命中了列表里不存在的已有词条。例如 Claude Code 的配置/技能合集对应真实存在的「Agent Skills智能体技能」，OpenClaw、AutoGPT 等已有产品也必须原样输出已有名称；但 ECC、Hermes Agent、DeepSeek Harness 等如果不在上方列表，就是新词条，不能写成重复。',
    '如果仓库代表一个已有词条没有覆盖的新产品、新技术或新概念，才创造新词条。不要把 GitHub 仓库的 owner 前缀放进名称。',
    '',
    '## 命名与字段',
    '- name：英文在前；有通行准确中文译名时直接把中文紧接在后，无空格，例如「Agent Skills智能体技能」「Semantic Caching语义缓存」。没有通行译名的品牌/产品/缩写只写英文，不要硬译，例如 OpenCode、Hermes Agent、ECC、REA、Superpowers。',
    '- category：concept=方法、范式、实践概念；technology=协议、框架、运行时、基础设施技术；product=具体产品、平台、可安装工具或 Agent 应用。按最主要身份选且只能选一个。',
    '- summary：中文两段，用空行分隔，总长 300–1000 字。第一段直接说明它是什么、给谁解决什么问题；第二段说明机制/特点、GitHub 热度或榜单信号、边界与仍需验证之处。只能依据给出的元数据和你可靠的知识，不编造功能、融资、用户数或发布日期。summary 只写项目本身，禁止出现「命中已有词条」「与已有词条重复」「仅作收录确认」「不再重复入库」「跳过入库」等系统处理说明——即使这是重复项，summary 也照常介绍项目，把查重结论只写在 reason。',
    '- importance：1–100 整数，建议 45–96。综合长期影响、品类代表性、采用与榜单信号，不要简单照抄 Star 数；已有大词条重复时重要性无意义可填 1。',
    '- attributes：1–8 个可复用短标签，保留英文技术名或 PascalCase，每个不超过 40 字符，不重复。',
    '- reason：一句中文，说明入选、判定不相关或命中了哪个已有词条。只有 name 确实逐字来自上方已有词条列表时才可写「命中已有词条」；否则应说明它为何是新的 AI 概念/技术/产品。',
    '- aiRelated=false 时：name=""，category="none"，summary=""，importance=0，attributes=[]。',
    '',
    '## 输出契约',
    '只返回一个 JSON 对象，不要 Markdown 围栏或解释。必须为输入中的每个 repoFullName 返回且仅返回一项。JSON Schema：',
    JSON.stringify(GITHUB_AI_TRIAGE_SCHEMA),
  ].join('\n');
  const compactRepos = options.repos.map(repo => ({
    repoFullName: repo.fullName,
    description: repo.description.slice(0, 500),
    language: repo.language,
    topics: repo.topics.slice(0, 16),
    stars: repo.stars,
    forks: repo.forks,
    githubCreatedAt: repo.createdAt.slice(0, 10),
    foundOn: repo.sourceKeys,
  }));
  return [
    { role: 'system', content: system },
    { role: 'user', content: `请对以下 ${compactRepos.length} 个仓库逐一判断并总结：\n${JSON.stringify(compactRepos)}` },
  ];
}

/** Ask the configured live model to classify a batch. No demo fallback, no fabricated entries. */
export async function triageGithubRepos(options: {
  repos: GithubTriageRepo[];
  existingNames: string[];
  config?: KnowledgeAiConfig;
  now?: Date;
  fetchImpl?: typeof fetch;
}): Promise<GithubTriageResult> {
  if (!options.config?.apiKey) return { ok: false, error: 'ai_not_configured' };
  const today = (options.now ?? new Date()).toISOString().slice(0, 10);
  const messages = buildGithubTriageMessages({ repos: options.repos, existingNames: options.existingNames, today });
  const responseFormat = { type: 'json_schema', json_schema: { name: 'github_ai_triage', strict: true, schema: GITHUB_AI_TRIAGE_SCHEMA } };
  for (const maxTokens of [10000, 14000]) {
    const completion = await completeResearch(options.config, messages, { maxTokens, temperature: 0.15, responseFormat, timeoutMs: 120_000, fetchImpl: options.fetchImpl });
    if (!completion.ok) return completion;
    if (completion.finishReason === 'length') continue;
    const parsed = parseGithubTriageItems(completion.content);
    // Schema drift occasionally drops/invalidates every row. Retry instead of reporting an entire batch as invalid.
    if (!parsed || parsed.items.length === 0) continue;
    const model = options.config.model?.trim() || 'unknown';
    // Missing repos stay pending in the caller. Invalid related entries are reported separately without inventing data.
    return { ok: true, items: parsed.items, invalidRepoNames: parsed.invalidRepoNames, provider: { mode: 'live', model } };
  }
  return { ok: false, error: 'ai_invalid_output' };
}
