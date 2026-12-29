import { isAdmin, attributeId, nameTaken } from './knowledge-graph.ts';
import { normalizeDisplayName, type KnowledgeAiConfig } from './knowledge-ai.ts';
import { decodeHtmlEntities } from './research-content.ts';
import { triageGithubRepos, type GithubTriageItem, type GithubTriageRepo } from './github-monitor-ai.ts';
import { AWESOME_AI_SOURCES, AWESOME_MIN_STARS, parseAwesomeGithubLinks, selectAwesomeCandidates, type AwesomeAiSource, type AwesomeCandidate, type AwesomeLinkGroup } from './github-awesome.ts';

export type GithubMonitorEnv = {
  DB?: D1Database;
  GITHUB_TOKEN?: string;
  GITHUB_MONITOR_MAX_TRIAGE?: string;
  GITHUB_MONITOR_BATCH_SIZE?: string;
  KNOWLEDGE_PASSWORD?: string;
  TOPIC_DOCUMENTS_PASSWORD?: string;
  AI_API_KEY?: string;
  AI_BASE_URL?: string;
  AI_MODEL?: string;
  OPENAI_API_KEY?: string;
  DEEPSEEK_API_KEY?: string;
};

export type LeaderboardSource = {
  key: string;
  title: string;
  kind: 'search' | 'trending';
  description: string;
  since?: 'daily' | 'weekly' | 'monthly';
  query?: 'overall' | 'forks' | 'rising' | 'ai' | 'llm' | 'agents' | 'mcp';
  perPage?: number;
  aiTopic?: boolean;
};

/** Ten machine-readable feeds. Search quotas: 7 requests/run (10/min unauthenticated, 30/min with a token). */
export const GITHUB_LEADERBOARD_SOURCES: LeaderboardSource[] = [
  { key: 'overall-stars', title: '全站 Star 总榜 Top 50', description: 'GitHub 全部公开仓库按 Star 总数排序（Search API）', kind: 'search', query: 'overall', perPage: 50 },
  { key: 'forks-all', title: '全站 Fork 榜 Top 30', description: '高星仓库按 Fork 总数排序，观察二次开发与采用信号', kind: 'search', query: 'forks', perPage: 30 },
  { key: 'trending-daily', title: 'GitHub Trending 日榜', description: 'GitHub 官方 Trending 页面，since=daily', kind: 'trending', since: 'daily' },
  { key: 'trending-weekly', title: 'GitHub Trending 周榜', description: 'GitHub 官方 Trending 页面，since=weekly', kind: 'trending', since: 'weekly' },
  { key: 'trending-monthly', title: 'GitHub Trending 月榜', description: 'GitHub 官方 Trending 页面，since=monthly', kind: 'trending', since: 'monthly' },
  { key: 'rising-30d', title: '近 30 天新星榜 Top 30', description: '最近 30 天创建、按当前 Star 排序的新仓库（Search API）', kind: 'search', query: 'rising', perPage: 30 },
  { key: 'topic-ai', title: 'AI 主题高星榜 Top 30', description: 'GitHub topic:ai，按 Star 排序', kind: 'search', query: 'ai', perPage: 30, aiTopic: true },
  { key: 'topic-llm', title: 'LLM 主题高星榜 Top 30', description: 'GitHub topic:llm，按 Star 排序', kind: 'search', query: 'llm', perPage: 30, aiTopic: true },
  { key: 'topic-ai-agents', title: 'AI Agents 主题高星榜 Top 30', description: 'GitHub topic:ai-agents，按 Star 排序', kind: 'search', query: 'agents', perPage: 30, aiTopic: true },
  { key: 'topic-mcp', title: 'MCP 主题高星榜 Top 30', description: 'GitHub topic:mcp，按 Star 排序', kind: 'search', query: 'mcp', perPage: 30, aiTopic: true },
];

type CollectedRepo = {
  repoId: string; fullName: string; htmlUrl: string; description: string; language: string | null; topics: string[];
  stars: number; forks: number; starsGained: number | null; createdAt: string; pushedAt: string | null;
};
type SourceCollection = { key: string; title: string; status: 'ok' | 'error'; repos: (CollectedRepo & { rank: number; sourceKey: string; aiTopic: boolean })[]; error?: string };
type RepoRow = {
  repo_id: string; full_name: string; html_url: string; description: string; language: string | null; topics_json: string;
  stars: number; forks: number; stars_gained: number | null; github_created_at: string | null; github_pushed_at: string | null;
  first_seen_at: string; last_seen_at: string; source_keys_json: string; triage_status: 'pending' | 'processed'; triage_attempts: number;
  ai_related: number | null; candidate_name: string | null; category: string | null; importance: number | null; summary: string | null;
  attributes_json: string; decision: string | null; decision_reason: string | null; kg_entry_id: string | null; processed_at: string | null; updated_at: string;
};
type TriageStats = {
  sources: { key: string; title: string; status: 'ok' | 'error'; count: number; error?: string }[];
  observations: number; uniqueRepos: number; newRepos: number; pendingBeforeTriage: number; aiRequested: number;
  inserted: { repo: string; name: string; category: string; importance: number; stars: number }[];
  duplicates: { repo: string; name: string; reason: string }[];
  notRelated: number; skipped: number; invalid: number; errors: string[];
  /** Free Workers plan: outbound fetches are capped per invocation. Trending cards without metadata are retried on later runs. */
  enrichmentRequests: number; enrichmentDeferred: number; awaitingMetadata: number;
  /** Curated AI Awesome directories are discovery sources: README links are mined into ordinary pending repos. */
  awesome: { key: string; repo: string; title: string; status: 'ok' | 'error'; links: number; error?: string; note?: string }[];
  awesomeDiscovered: { repo: string; sourceRepo: string; sourceKey: string; linkRank: number }[];
  awesomeMetadataRequests: number; awesomeDeferred: number; awesomeUnavailable: number; awesomeFiltered: number;
};

/** Cloudflare Workers Free allows 50 fetch subrequests per invocation. D1 binding calls do not count. */
export const WORKER_SUBREQUEST_BUDGET = 50;
/** Keep two fetches of headroom for an unexpected provider/API redirect or retry. */
const SUBREQUEST_SAFETY_MARGIN = 2;
/** One triage batch can call the model twice (first budget, then the larger-budget retry). */
const MAX_TRIAGE_CALLS_PER_BATCH = 2;
const MAX_TRIAGE_BATCHES = 16;
/** Maximum new linked repositories enriched per run; remaining links stay for later runs (README is re-read daily). */
export const AWESOME_METADATA_MAX_PER_RUN = 10;

/**
 * Size a run so collection (10 leaderboards + 10 Awesome READMEs) + linked-repo metadata + Trending metadata
 * enrichment + every possible model retry stays within the Free plan's 50 outbound fetches. A large maxTriage with
 * a tiny batch size widens the batch instead of dropping repositories; the model schema accepts up to 12 per call.
 */
export function githubMonitorRequestPlan(maxTriageValue: number, batchSizeValue: number) {
  const requested = Math.min(60, Math.max(1, Math.trunc(Number.isFinite(maxTriageValue) ? maxTriageValue : 24)));
  let batchSize = Math.min(10, Math.max(1, Math.trunc(Number.isFinite(batchSizeValue) ? batchSizeValue : 6)));
  if (Math.ceil(requested / batchSize) > MAX_TRIAGE_BATCHES) batchSize = Math.min(10, Math.ceil(requested / MAX_TRIAGE_BATCHES));
  const aiBatches = Math.ceil(requested / batchSize);
  const reservedModelRequests = aiBatches * MAX_TRIAGE_CALLS_PER_BATCH;
  // Every run reads the ten curated README files from raw.githubusercontent.com before the optional metadata fetches.
  const auxiliaryBudget = Math.max(0, WORKER_SUBREQUEST_BUDGET - GITHUB_LEADERBOARD_SOURCES.length - AWESOME_AI_SOURCES.length - reservedModelRequests - SUBREQUEST_SAFETY_MARGIN);
  const awesomeMetadataBudget = Math.min(AWESOME_METADATA_MAX_PER_RUN, auxiliaryBudget);
  const enrichmentBudget = Math.max(0, auxiliaryBudget - awesomeMetadataBudget);
  return { requested, batchSize, aiBatches, reservedModelRequests, auxiliaryBudget, awesomeMetadataBudget, enrichmentBudget };
}
export type GithubMonitorRun = { id: string; trigger: 'cron' | 'manual'; status: 'completed' | 'partial' | 'failed'; stats: TriageStats; error?: string };

const AI_SIGNAL = /(?:^|[^a-z])(ai|a\.i\.|llm|llms|gpt|chatgpt|claude|codex|gemini|copilot|openai|anthropic|deepseek|qwen|gemma|llama|mistral|ollama|langchain|rag|mcp|agent|agents|agentic|agent-skills|machine[- ]learning|deep[- ]learning|neural|transformer|embedding|embeddings|generative|prompt[- ]engineering|fine[- ]tun(?:e|ing)|inference|vector[- ]database)(?:[^a-z]|$)/i;
const AI_TOPICS = new Set(['ai', 'artificial-intelligence', 'llm', 'llms', 'llmops', 'machine-learning', 'deep-learning', 'generative-ai', 'ai-agents', 'ai-agent', 'agents', 'agent', 'agent-skills', 'rag', 'mcp', 'prompt-engineering', 'claude-code', 'codex', 'openai', 'anthropic']);

/** Broad prefilter only; every positive still goes through the live AI triage. */
export function isLikelyAiRepo(repo: Pick<CollectedRepo, 'fullName' | 'description' | 'topics'>) {
  if (repo.topics.some(topic => AI_TOPICS.has(topic.toLowerCase()))) return true;
  return AI_SIGNAL.test(`${repo.fullName.replace(/[-_/]+/g, ' ')} ${repo.description}`);
}

function escapeRegExp(value: string) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function stripHtml(value: string) { return decodeHtmlEntities(value.replace(/<svg[\s\S]*?<\/svg>/gi, ' ').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim(); }
function numeric(value: string) { return Number(value.replace(/[^0-9]/g, '')) || 0; }
function isoDateOnly(value: string | null | undefined) { return value && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : null; }

/** Parse the official Trending HTML without a browser. Only the public repository cards are read. */
export function parseTrendingRepos(html: string, sourceKey: string, aiTopic = false): SourceCollection['repos'] {
  const repos: SourceCollection['repos'] = [];
  const articles = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)].map(match => match[1]);
  for (const [index, article] of articles.entries()) {
    const nameMatch = /<h2\b[^>]*>[\s\S]*?href="\/([^"?#]+\/[^"?#]+)"/i.exec(article);
    if (!nameMatch) continue;
    const fullName = decodeHtmlEntities(nameMatch[1]).replace(/^\/+|\/+$/g, '');
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(fullName)) continue;
    const escaped = escapeRegExp(fullName);
    const count = (kind: 'stargazers' | 'forks') => {
      const anchor = new RegExp(`href="/${escaped}/${kind}"[^>]*>([\\s\\S]*?)<\\/a>`, 'i').exec(article);
      return anchor ? numeric(stripHtml(anchor[1])) : 0;
    };
    const description = /<p\b[^>]*>([\s\S]*?)<\/p>/i.exec(article)?.[1] ?? '';
    const language = /itemprop="programmingLanguage"[^>]*>([^<]+)</i.exec(article)?.[1];
    const gained = /([\d,]+)\s+stars\s+(?:today|this week|this month)/i.exec(stripHtml(article));
    repos.push({
      repoId: '', fullName, htmlUrl: `https://github.com/${fullName}`,
      description: stripHtml(description).slice(0, 600), language: language ? stripHtml(language) : null, topics: [],
      stars: count('stargazers'), forks: count('forks'), starsGained: gained ? numeric(gained[1]) : null, createdAt: '', pushedAt: null,
      rank: index + 1, sourceKey, aiTopic,
    });
  }
  return repos;
}

function githubHeaders(env: GithubMonitorEnv, accept = 'application/vnd.github+json') {
  const headers: Record<string, string> = { accept, 'user-agent': 'AI-Radar-GitHub-Leaderboard-Monitor/1.0', 'x-github-api-version': '2022-11-28' };
  if (env.GITHUB_TOKEN?.trim()) headers.authorization = `Bearer ${env.GITHUB_TOKEN.trim()}`;
  return headers;
}

function searchQuery(source: LeaderboardSource, now: Date) {
  if (source.query === 'overall' || source.query === 'forks') return 'stars:>=1000';
  if (source.query === 'rising') {
    const since = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    return `created:>=${since} stars:>=50`;
  }
  if (source.query === 'ai') return 'topic:ai stars:>=100';
  if (source.query === 'llm') return 'topic:llm stars:>=100';
  if (source.query === 'agents') return 'topic:ai-agents stars:>=50';
  if (source.query === 'mcp') return 'topic:mcp stars:>=50';
  return 'stars:>=1000';
}

function mapApiRepo(item: Record<string, any>, sourceKey: string, rank: number, aiTopic: boolean): CollectedRepo & { rank: number; sourceKey: string; aiTopic: boolean } {
  return {
    repoId: String(item.id), fullName: String(item.full_name), htmlUrl: String(item.html_url || `https://github.com/${item.full_name}`),
    description: typeof item.description === 'string' ? item.description : '', language: typeof item.language === 'string' ? item.language : null,
    topics: Array.isArray(item.topics) ? item.topics.filter((topic: unknown): topic is string => typeof topic === 'string').slice(0, 20) : [],
    stars: Number(item.stargazers_count) || 0, forks: Number(item.forks_count) || 0, starsGained: null,
    createdAt: typeof item.created_at === 'string' ? item.created_at : '', pushedAt: typeof item.pushed_at === 'string' ? item.pushed_at : null,
    rank, sourceKey, aiTopic,
  };
}

async function collectSource(source: LeaderboardSource, now: Date, env: GithubMonitorEnv, fetchImpl: typeof fetch): Promise<SourceCollection> {
  try {
    if (source.kind === 'search') {
      const params = new URLSearchParams({
        q: searchQuery(source, now), sort: source.query === 'forks' ? 'forks' : 'stars', order: 'desc', per_page: String(source.perPage ?? 30),
      });
      const response = await fetchImpl(`https://api.github.com/search/repositories?${params}`, { headers: githubHeaders(env), signal: AbortSignal.timeout(20_000) });
      if (!response.ok) return { key: source.key, title: source.title, status: 'error', repos: [], error: `github_search_http_${response.status}` };
      const payload = await response.json() as { items?: unknown };
      if (!Array.isArray(payload.items)) return { key: source.key, title: source.title, status: 'error', repos: [], error: 'github_search_invalid_response' };
      const repos = payload.items.filter((item): item is Record<string, any> => Boolean(item && typeof item === 'object' && typeof (item as any).full_name === 'string' && Number.isFinite(Number((item as any).id))))
        .map((item, index) => mapApiRepo(item, source.key, index + 1, Boolean(source.aiTopic)));
      return { key: source.key, title: source.title, status: 'ok', repos };
    }
    const response = await fetchImpl(`https://github.com/trending?since=${source.since ?? 'daily'}`, {
      headers: { accept: 'text/html,application/xhtml+xml', 'user-agent': 'Mozilla/5.0 (compatible; AI-Radar-GitHub-Leaderboard-Monitor/1.0)' }, signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return { key: source.key, title: source.title, status: 'error', repos: [], error: `github_trending_http_${response.status}` };
    const html = await response.text();
    const repos = parseTrendingRepos(html, source.key, false);
    if (!repos.length) return { key: source.key, title: source.title, status: 'error', repos: [], error: 'github_trending_unreadable' };
    return { key: source.key, title: source.title, status: 'ok', repos };
  } catch (error) {
    const name = (error as { name?: string })?.name;
    return { key: source.key, title: source.title, status: 'error', repos: [], error: name === 'TimeoutError' || name === 'AbortError' ? 'github_timeout' : 'github_unreachable' };
  }
}

type AwesomeReadmeResult = { source: AwesomeAiSource; status: 'ok' | 'error'; links: { fullName: string; rank: number }[]; error?: string; note?: string };

/** Read one curated directory README. raw.githubusercontent.com is not the rate-limited REST API. */
async function fetchAwesomeReadme(source: AwesomeAiSource, fetchImpl: typeof fetch): Promise<AwesomeReadmeResult> {
  try {
    const rawPath = source.repo.split('/').map(encodeURIComponent).join('/');
    const response = await fetchImpl(`https://raw.githubusercontent.com/${rawPath}/HEAD/README.md`, {
      headers: { accept: 'text/plain,text/markdown', 'user-agent': 'AI-Radar-GitHub-Leaderboard-Monitor/1.0' }, signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return { source, status: 'error', links: [], error: `github_readme_http_${response.status}` };
    const markdown = await response.text();
    if (markdown.length > 2_000_000) return { source, status: 'error', links: [], error: 'github_readme_too_large' };
    const links = parseAwesomeGithubLinks(markdown, source.repo);
    // Some curated directories are prompt/rule/template galleries stored inside the repository itself.
    // They are valid monitored sources even when they do not link out to external GitHub projects.
    if (!links.length) return { source, status: 'ok', links: [], note: 'no_external_github_projects' };
    return { source, status: 'ok', links };
  } catch (error) {
    const name = (error as { name?: string })?.name;
    return { source, status: 'error', links: [], error: name === 'TimeoutError' || name === 'AbortError' ? 'github_readme_timeout' : 'github_readme_unreachable' };
  }
}

async function enrichTrendingRepo(repo: CollectedRepo & { rank: number; sourceKey: string; aiTopic: boolean }, env: GithubMonitorEnv, fetchImpl: typeof fetch) {
  if (repo.repoId && repo.createdAt) return { ...repo, aiTopic: Boolean(repo.aiTopic || isLikelyAiRepo(repo)) };
  try {
    const response = await fetchImpl(`https://api.github.com/repos/${repo.fullName}`, { headers: githubHeaders(env), signal: AbortSignal.timeout(15_000) });
    if (!response.ok) return null;
    const item = await response.json() as Record<string, any>;
    const mapped = mapApiRepo(item, repo.sourceKey, repo.rank, false);
    return { ...mapped, stars: repo.stars || mapped.stars, forks: repo.forks || mapped.forks, starsGained: repo.starsGained, description: repo.description || mapped.description, language: repo.language ?? mapped.language, aiTopic: isLikelyAiRepo({ ...mapped, description: repo.description || mapped.description }) };
  } catch { return null; }
}

function chunk<T>(values: T[], size: number) { const chunks: T[][] = []; for (let i = 0; i < values.length; i += size) chunks.push(values.slice(i, i + size)); return chunks; }

/**
 * The model occasionally appends a contradictory "already exists / skipped as duplicate" sentence even when the
 * candidate was actually new and is about to be inserted. Summary fields must describe the project only; dedupe
 * bookkeeping belongs in decision_reason. Strip those meta sentences defensively.
 */
export function sanitizeInsertedSummary(summary: string) {
  return summary
    .replace(/[^。！？\n]*(?:命中[^。！？\n]*已有(?:词条|条目)|与已有[^。！？\n]*重复|重复入库|仅作收录确认)[^。！？\n]*[。！？]?/g, '')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** Keep the model's editorial score but never let a very widely adopted repository collapse to a tiny timeline label. */
export function githubImportance(modelImportance: number, stars: number) {
  const adoptionFloor = stars >= 300_000 ? 88 : stars >= 200_000 ? 84 : stars >= 100_000 ? 80
    : stars >= 50_000 ? 74 : stars >= 20_000 ? 68 : stars >= 5_000 ? 60 : 52;
  return Math.min(96, Math.max(adoptionFloor, Math.round(modelImportance)));
}

async function insertKnowledgeEntry(db: D1Database, item: GithubTriageItem & { category: 'concept' | 'technology' | 'product' }, repo: RepoRow, now: string) {
  const id = crypto.randomUUID();
  const attributes = item.attributes.slice(0, 8).map(name => ({ name, key: name.toLowerCase() }));
  const attrRows = await Promise.all(attributes.map(async attribute => ({ ...attribute, id: await attributeId(attribute.key) })));
  const statements = [
    ...attrRows.map(attribute => db.prepare('INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES (?, ?, ?, ?)').bind(attribute.id, attribute.name, attribute.key, now)),
    db.prepare('INSERT INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(id, item.name, item.category, (repo.github_created_at ?? now).slice(0, 10), item.summary, item.importance, now, now),
    ...attrRows.map(attribute => db.prepare('INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES (?, ?)').bind(id, attribute.id)),
  ];
  await db.batch(statements);
  return id;
}

function emptyStats(): TriageStats {
  return { sources: [], observations: 0, uniqueRepos: 0, newRepos: 0, pendingBeforeTriage: 0, aiRequested: 0, inserted: [], duplicates: [], notRelated: 0, skipped: 0, invalid: 0, errors: [], enrichmentRequests: 0, enrichmentDeferred: 0, awaitingMetadata: 0, awesome: [], awesomeDiscovered: [], awesomeMetadataRequests: 0, awesomeDeferred: 0, awesomeUnavailable: 0, awesomeFiltered: 0 };
}

/**
 * Collect every monitored leaderboard, persist its observations, triage pending AI-related repositories with the live
 * model, and insert only canonical non-duplicate entries. Designed to be called by the daily Cron Trigger or an admin.
 */
export async function runGithubMonitor(env: GithubMonitorEnv, options: { trigger: 'cron' | 'manual'; now?: Date; maxTriage?: number; batchSize?: number; fetchImpl?: typeof fetch } = { trigger: 'manual' }): Promise<GithubMonitorRun> {
  const db = env.DB;
  if (!db) throw new Error('staging_database_not_configured');
  const now = options.now ?? new Date();
  const nowIso = now.toISOString();
  const stats = emptyStats();
  const runId = crypto.randomUUID();
  const fetchImpl = options.fetchImpl ?? fetch;
  // Plan before any outbound fetch: the Free plan caps total fetch() subrequests per invocation.
  const requestedSetting = options.maxTriage ?? (Number(env.GITHUB_MONITOR_MAX_TRIAGE ?? 24) || 24);
  const batchSetting = options.batchSize ?? (Number(env.GITHUB_MONITOR_BATCH_SIZE ?? 6) || 6);
  const plan = githubMonitorRequestPlan(requestedSetting, batchSetting);
  const recentRunning = await db.prepare("SELECT id FROM gh_monitor_runs WHERE status = 'running' AND started_at > ? LIMIT 1").bind(new Date(now.getTime() - 30 * 60 * 1000).toISOString()).first<{ id: string }>();
  if (recentRunning) return { id: recentRunning.id, trigger: options.trigger, status: 'partial', stats, error: 'already_running' };
  await db.prepare("INSERT INTO gh_monitor_runs (id, trigger, started_at, status, stats_json) VALUES (?, ?, ?, 'running', '{}')").bind(runId, options.trigger, nowIso).run();
  let status: GithubMonitorRun['status'] = 'completed';
  try {
    // ── 1. Collect all leaderboards ────────────────────────────────────────────
    const collected: SourceCollection[] = [];
    for (const source of GITHUB_LEADERBOARD_SOURCES) collected.push(await collectSource(source, now, env, fetchImpl));
    // Read the ten curated AI Awesome directories. They are discovery sources: only linked projects are inserted later.
    const awesomeReadmes = await Promise.all(AWESOME_AI_SOURCES.map(source => fetchAwesomeReadme(source, fetchImpl)));
    for (const result of awesomeReadmes) stats.awesome.push({ key: result.source.key, repo: result.source.repo, title: result.source.title, status: result.status, links: result.links.length, ...(result.error ? { error: result.error } : {}), ...(result.note ? { note: result.note } : {}) });
    const sourceErrors = collected.filter(source => source.status === 'error');
    for (const source of collected) stats.sources.push({ key: source.key, title: source.title, status: source.status, count: source.repos.length, ...(source.error ? { error: source.error } : {}) });
    stats.observations = collected.reduce((sum, source) => sum + source.repos.length, 0);
    if (sourceErrors.length) { status = 'partial'; stats.errors.push(...sourceErrors.map(source => `${source.key}:${source.error}`)); }
    if (sourceErrors.length === GITHUB_LEADERBOARD_SOURCES.length) throw new Error('all_github_sources_failed');
    const awesomeErrors = awesomeReadmes.filter(result => result.status === 'error');
    if (awesomeErrors.length) {
      status = 'partial';
      stats.errors.push(...awesomeErrors.map(result => `awesome:${result.source.key}:${result.error}`));
    }

    // ── 2. Merge repos and enrich Trending entries with the repositories API ───
    const aggregated = new Map<string, CollectedRepo & { observations: { sourceKey: string; rank: number; starsGained: number | null; aiTopic: boolean }[] }>();
    const merge = (repo: CollectedRepo, observation: { sourceKey: string; rank: number; starsGained: number | null; aiTopic: boolean }) => {
      const key = repo.fullName.toLowerCase();
      const existing = aggregated.get(key);
      if (existing) {
        existing.observations.push(observation);
        existing.starsGained = Math.max(existing.starsGained ?? 0, observation.starsGained ?? 0) || null;
        // A Trending card has no repository id/created_at/topics. If the same repo later appears in a Search feed,
        // fill those gaps so AI triage and the knowledge-graph date use authoritative metadata.
        if (!existing.repoId && repo.repoId) existing.repoId = repo.repoId;
        if (!existing.createdAt && repo.createdAt) existing.createdAt = repo.createdAt;
        if (!existing.pushedAt && repo.pushedAt) existing.pushedAt = repo.pushedAt;
        if (!existing.topics.length && repo.topics.length) existing.topics = repo.topics;
        existing.stars = Math.max(existing.stars, repo.stars);
        existing.forks = Math.max(existing.forks, repo.forks);
      } else aggregated.set(key, { ...repo, observations: [observation] });
    };
    for (const source of collected) for (const repo of source.repos) merge(repo, { sourceKey: source.key, rank: repo.rank, starsGained: repo.starsGained, aiTopic: repo.aiTopic });
    // Read stored metadata first: yesterday's enriched Trending repos need no API call today.
    const existingRows = await db.prepare('SELECT * FROM gh_repos').all<RepoRow>();
    const existingById = new Map(existingRows.results.map(row => [row.repo_id, row]));
    const existingByFullName = new Map(existingRows.results.map(row => [row.full_name.toLowerCase(), row]));
    // ── 2b. Mine curated Awesome READMEs into ordinary repositories (round-robin, bounded by fetch budget) ──
    const awesomeGroups: AwesomeLinkGroup[] = awesomeReadmes.filter(result => result.status === 'ok').map(result => ({ key: result.source.key, repo: result.source.repo, links: result.links }));
    const alreadySeen = new Set<string>([...existingByFullName.keys(), ...aggregated.keys(), ...AWESOME_AI_SOURCES.map(source => source.repo.toLowerCase())]);
    const awesomeCandidates = selectAwesomeCandidates(awesomeGroups, alreadySeen, plan.awesomeMetadataBudget);
    const unavailableAwesome: (AwesomeCandidate & { source: AwesomeAiSource })[] = [];
    const lowStarAwesome: { repo: CollectedRepo; sourceKey: string }[] = [];
    for (let ci = 0; ci < awesomeCandidates.length; ci++) {
      const candidate = awesomeCandidates[ci];
      const source = AWESOME_AI_SOURCES.find(item => `awesome:${item.key}` === candidate.sourceKey)!;
      stats.awesomeMetadataRequests++;
      let response: Response | null = null;
      let metadataError = '';
      try {
        response = await fetchImpl(`https://api.github.com/repos/${candidate.fullName}`, { headers: githubHeaders(env), signal: AbortSignal.timeout(15_000) });
        if (response.ok) {
          const item = await response.json() as Record<string, any>;
          if (typeof item?.full_name !== 'string' || !Number.isFinite(Number(item?.id))) metadataError = 'invalid_repo_metadata';
          else {
            const mapped = mapApiRepo(item, candidate.sourceKey, candidate.linkRank, true);
            // A curated directory lists early-stage experiments too. Only notable projects reach AI triage / KG.
            if (mapped.stars < AWESOME_MIN_STARS) {
              stats.awesomeFiltered++;
              lowStarAwesome.push({ repo: mapped, sourceKey: candidate.sourceKey });
              continue;
            }
            merge(mapped, { sourceKey: candidate.sourceKey, rank: candidate.linkRank, starsGained: null, aiTopic: true });
            stats.observations++;
            stats.awesomeDiscovered.push({ repo: candidate.fullName, sourceRepo: candidate.sourceRepo, sourceKey: candidate.sourceKey, linkRank: candidate.linkRank });
            continue;
          }
        } else if ([404, 410, 451].includes(response.status)) {
          unavailableAwesome.push({ ...candidate, source });
          continue;
        } else if (response.status === 403 || response.status === 429) {
          stats.awesomeDeferred += awesomeCandidates.length - ci;
          stats.errors.push(`awesome:${candidate.sourceKey}:metadata_http_${response.status}`);
          status = 'partial';
          break;
        } else metadataError = `metadata_http_${response.status}`;
      } catch (error) {
        metadataError = (error as { name?: string })?.name === 'TimeoutError' || (error as { name?: string })?.name === 'AbortError' ? 'metadata_timeout' : 'metadata_unreachable';
      }
      if (metadataError) {
        stats.awesomeDeferred++;
        stats.errors.push(`awesome:${source.key}:${metadataError}`);
        status = 'partial';
      }
    }
    for (const source of collected.filter(source => source.key.startsWith('trending-'))) {
      for (const repo of source.repos) {
        const key = repo.fullName.toLowerCase();
        const group = aggregated.get(key);
        if (!group) continue;
        if (!group.repoId || !group.createdAt) {
          const known = existingByFullName.get(key);
          if (known?.github_created_at) {
            aggregated.set(key, {
              ...group,
              repoId: group.repoId || known.repo_id,
              createdAt: group.createdAt || known.github_created_at,
              pushedAt: group.pushedAt ?? known.github_pushed_at,
              topics: group.topics.length ? group.topics : safeParseArray<string>(known.topics_json),
              language: group.language ?? known.language,
            });
            continue;
          }
          if (stats.enrichmentRequests >= plan.enrichmentBudget) { stats.enrichmentDeferred++; continue; }
          stats.enrichmentRequests++;
          const enriched = await enrichTrendingRepo({ ...group, aiTopic: group.observations.some(observation => observation.aiTopic), rank: repo.rank, sourceKey: source.key }, env, fetchImpl);
          if (enriched) {
            const observations = group.observations;
            aggregated.set(key, { ...group, ...enriched, observations, starsGained: Math.max(group.starsGained ?? 0, enriched.starsGained ?? 0) || null });
          }
        }
      }
    }
    stats.uniqueRepos = aggregated.size;

    // ── 3. Persist repositories + ranking observations ────────────────────────
    const writes: D1PreparedStatement[] = [];
    const rankingWrites: D1PreparedStatement[] = [];
    // Broken links (404/410/451) are remembered as skipped tombstones so they do not consume a metadata slot every day.
    for (const broken of unavailableAwesome) {
      const repoId = `gh:${broken.fullName.toLowerCase()}`;
      writes.push(db.prepare(`INSERT OR IGNORE INTO gh_repos (repo_id, full_name, html_url, description, language, topics_json, stars, forks, stars_gained, github_created_at, github_pushed_at, first_seen_at, last_seen_at, source_keys_json, triage_status, decision, decision_reason, processed_at, updated_at) VALUES (?, ?, ?, '', NULL, '[]', 0, 0, NULL, NULL, NULL, ?, ?, ?, 'processed', 'skipped', 'awesome_link_unavailable', ?, ?)`)
        .bind(repoId, broken.fullName, `https://github.com/${broken.fullName}`, nowIso, nowIso, JSON.stringify([broken.sourceKey]), nowIso, nowIso));
      stats.awesomeUnavailable++;
    }
    // Low-star discoveries keep their real metadata as skipped rows, so they consume neither AI calls nor future slots.
    for (const low of lowStarAwesome) {
      const repo = low.repo;
      writes.push(db.prepare(`INSERT OR IGNORE INTO gh_repos (repo_id, full_name, html_url, description, language, topics_json, stars, forks, stars_gained, github_created_at, github_pushed_at, first_seen_at, last_seen_at, source_keys_json, triage_status, decision, decision_reason, processed_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, 'processed', 'skipped', 'awesome_below_star_threshold', ?, ?)`)
        .bind(repo.repoId, repo.fullName, repo.htmlUrl, repo.description, repo.language, JSON.stringify(repo.topics), repo.stars, repo.forks, repo.createdAt || null, repo.pushedAt, nowIso, nowIso, JSON.stringify([low.sourceKey]), nowIso, nowIso));
    }
    for (const repo of aggregated.values()) {
      const observations = repo.observations;
      const sourceKeys = [...new Set(observations.map(observation => observation.sourceKey))];
      const aiTopic = observations.some(observation => observation.aiTopic);
      let repoId = repo.repoId || `gh:${repo.fullName.toLowerCase()}`;
      const existing = existingById.get(repoId) ?? existingRows.results.find(row => row.full_name.toLowerCase() === repo.fullName.toLowerCase());
      if (existing) {
        repoId = existing.repo_id;
        const sources = [...new Set([...safeParseArray(existing.source_keys_json), ...sourceKeys])];
        let triageStatus = existing.triage_status; let decision = existing.decision; let reason = existing.decision_reason;
        if (triageStatus === 'processed' && decision === 'not_ai' && reason === 'prefilter_no_ai_signal' && aiTopic) { triageStatus = 'pending'; decision = 'pending'; reason = null; }
        // Metadata can be unavailable when a Trending enrichment was deferred by the subrequest budget or a transient API error.
        // Those repositories stay recoverable; never leave them permanently skipped or send metadata-less rows to the model.
        if (triageStatus === 'processed' && decision === 'skipped' && (reason === 'missing_github_metadata' || reason === 'awaiting_github_metadata')) {
          triageStatus = 'pending'; decision = 'pending'; reason = repo.createdAt ? null : 'awaiting_github_metadata';
        }
        if (triageStatus === 'pending' && reason === 'awaiting_github_metadata') {
          if (repo.createdAt) reason = null;
          stats.awaitingMetadata++;
        }
        writes.push(db.prepare(`UPDATE gh_repos SET full_name=?, html_url=?, description=?, language=?, topics_json=?, stars=?, forks=?, stars_gained=?, github_created_at=COALESCE(github_created_at, ?), github_pushed_at=COALESCE(?, github_pushed_at), last_seen_at=?, source_keys_json=?, triage_status=?, decision=?, decision_reason=?, updated_at=? WHERE repo_id=?`)
          .bind(repo.fullName, repo.htmlUrl, repo.description, repo.language, JSON.stringify(repo.topics), repo.stars, repo.forks, repo.starsGained ?? existing.stars_gained, repo.createdAt || null, repo.pushedAt, nowIso, JSON.stringify(sources), triageStatus, decision, reason, nowIso, repoId));
      } else {
        const createdAt = isoDateOnly(repo.createdAt);
        let triageStatus: 'pending' | 'processed' = 'pending'; let decision = 'pending'; let reason: string | null = null;
        if (!createdAt) { triageStatus = 'pending'; decision = 'pending'; reason = 'awaiting_github_metadata'; stats.awaitingMetadata++; }
        else if (createdAt < '2020-01-01') { triageStatus = 'processed'; decision = 'skipped'; reason = 'before_timeline_scope'; stats.skipped++; }
        else if (!aiTopic && !isLikelyAiRepo(repo)) { triageStatus = 'processed'; decision = 'not_ai'; reason = 'prefilter_no_ai_signal'; }
        if (triageStatus === 'processed' && decision === 'not_ai' && reason === 'prefilter_no_ai_signal') stats.notRelated++;
        writes.push(db.prepare(`INSERT INTO gh_repos (repo_id, full_name, html_url, description, language, topics_json, stars, forks, stars_gained, github_created_at, github_pushed_at, first_seen_at, last_seen_at, source_keys_json, triage_status, decision, decision_reason, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .bind(repoId, repo.fullName, repo.htmlUrl, repo.description, repo.language, JSON.stringify(repo.topics), repo.stars, repo.forks, repo.starsGained, repo.createdAt || null, repo.pushedAt, nowIso, nowIso, JSON.stringify(sourceKeys), triageStatus, decision, reason, nowIso));
        existingById.set(repoId, { repo_id: repoId, full_name: repo.fullName, html_url: repo.htmlUrl, description: repo.description, language: repo.language, topics_json: JSON.stringify(repo.topics), stars: repo.stars, forks: repo.forks, stars_gained: repo.starsGained, github_created_at: repo.createdAt || null, github_pushed_at: repo.pushedAt, first_seen_at: nowIso, last_seen_at: nowIso, source_keys_json: JSON.stringify(sourceKeys), triage_status: triageStatus, triage_attempts: 0, ai_related: null, candidate_name: null, category: null, importance: null, summary: null, attributes_json: '[]', decision, decision_reason: reason, kg_entry_id: null, processed_at: null, updated_at: nowIso });
        stats.newRepos++;
      }
      for (const observation of observations) rankingWrites.push(db.prepare('INSERT OR REPLACE INTO gh_monitor_rankings (run_id, source_key, repo_id, rank, stars, stars_gained, captured_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(runId, observation.sourceKey, repoId, observation.rank, repo.stars, observation.starsGained, nowIso));
    }
    for (const group of chunk([...writes, ...rankingWrites], 50)) await db.batch(group);

    // ── 4. AI triage of pending repos (bounded per run; rest stay pending) ─────
    const { requested, batchSize } = plan;
    // Repositories still waiting for GitHub metadata stay pending but are not sent to the model yet.
    // Reserve a small slice of every run for Awesome-discovered projects so the existing backlog cannot starve them.
    const allPending = await db.prepare("SELECT * FROM gh_repos WHERE triage_status = 'pending' AND github_created_at IS NOT NULL AND github_created_at >= '2020-01-01' ORDER BY stars DESC, repo_id ASC").all<RepoRow>();
    const fromAwesome = (row: RepoRow) => safeParseArray<string>(row.source_keys_json).some(key => key.startsWith('awesome:'));
    const awesomeReserve = Math.min(4, Math.max(1, Math.floor(requested / 4)));
    const reservedAwesome = allPending.results.filter(fromAwesome).slice(0, awesomeReserve);
    const reservedIds = new Set(reservedAwesome.map(row => row.repo_id));
    const pendingResults = [...reservedAwesome, ...allPending.results.filter(row => !reservedIds.has(row.repo_id)).slice(0, Math.max(0, requested - reservedAwesome.length))];
    const pendingRows = { results: pendingResults };
    stats.pendingBeforeTriage = pendingRows.results.length;
    const aiConfig: KnowledgeAiConfig = { apiKey: env.AI_API_KEY ?? env.OPENAI_API_KEY ?? env.DEEPSEEK_API_KEY, baseUrl: env.AI_BASE_URL, model: env.AI_MODEL };
    if (pendingRows.results.length && !aiConfig.apiKey) {
      stats.errors.push('ai_not_configured');
      status = 'partial';
    } else {
      for (const batch of chunk(pendingRows.results, batchSize)) {
        const named = await db.prepare('SELECT name FROM kg_entries ORDER BY name').all<{ name: string }>();
        const existingNames = named.results.map(row => row.name);
        const input: GithubTriageRepo[] = batch.map(repo => ({
          repoId: repo.repo_id, fullName: repo.full_name, description: repo.description, language: repo.language, topics: safeParseArray(repo.topics_json),
          stars: repo.stars, forks: repo.forks, createdAt: repo.github_created_at ?? nowIso, sourceKeys: safeParseArray(repo.source_keys_json),
        }));
        stats.aiRequested += batch.length;
        const triaged = await triageGithubRepos({ repos: input, existingNames, config: aiConfig, now, fetchImpl });
        const updates: D1PreparedStatement[] = [];
        if (!triaged.ok) {
          stats.errors.push(`ai:${triaged.error}`);
          // Transient provider outages leave repos pending without consuming their three invalid-output attempts.
          if (triaged.error === 'ai_invalid_output') {
            for (const repo of batch) updates.push(db.prepare('UPDATE gh_repos SET triage_attempts = triage_attempts + 1, updated_at = ? WHERE repo_id = ?').bind(nowIso, repo.repo_id));
            for (const group of chunk(updates, 50)) await db.batch(group);
          }
          status = 'partial';
          break;
        }
        const byName = new Map(triaged.items.map(item => [item.repoFullName.toLowerCase(), item]));
        for (const repo of batch) {
          const item = byName.get(repo.full_name.toLowerCase());
          if (!item) {
            stats.invalid++;
            const attempts = repo.triage_attempts + 1;
            const processed = attempts >= 3;
            updates.push(db.prepare('UPDATE gh_repos SET triage_attempts=?, triage_status=?, decision=?, decision_reason=?, processed_at=?, updated_at=? WHERE repo_id=?')
              .bind(attempts, processed ? 'processed' : 'pending', processed ? 'invalid' : 'pending', processed ? '模型连续未返回该仓库的有效结构化结果' : '等待模型重试', processed ? nowIso : null, nowIso, repo.repo_id));
            continue;
          }
          if (!item.aiRelated) {
            stats.notRelated++;
            updates.push(db.prepare("UPDATE gh_repos SET triage_status='processed', decision='not_ai', decision_reason=?, processed_at=?, updated_at=? WHERE repo_id=?").bind(item.reason, nowIso, nowIso, repo.repo_id));
            continue;
          }
          const category = item.category as 'concept' | 'technology' | 'product';
          const name = normalizeDisplayName(item.name);
          if (await nameTaken(db, name)) {
            stats.duplicates.push({ repo: repo.full_name, name, reason: '已有知识图谱词条（规范名或英文主名相同）' });
            updates.push(db.prepare("UPDATE gh_repos SET triage_status='processed', ai_related=1, candidate_name=?, category=?, importance=?, summary=?, attributes_json=?, decision='duplicate', decision_reason=?, processed_at=?, updated_at=? WHERE repo_id=?")
              .bind(name, category, item.importance, item.summary, JSON.stringify(item.attributes), `与已有词条重复：${name}`, nowIso, nowIso, repo.repo_id));
            continue;
          }
          const createdAt = isoDateOnly(repo.github_created_at);
          if (!createdAt || createdAt < '2020-01-01') {
            stats.skipped++;
            updates.push(db.prepare("UPDATE gh_repos SET triage_status='processed', decision='skipped', decision_reason=?, processed_at=?, updated_at=? WHERE repo_id=?").bind(!createdAt ? '缺少可信的仓库创建日期，未写入时间线' : '早于 2020 年时间线范围', nowIso, nowIso, repo.repo_id));
            continue;
          }
          const importance = githubImportance(item.importance, repo.stars);
          const cleanSummary = sanitizeInsertedSummary(item.summary);
          if (cleanSummary.length < 30) {
            stats.invalid++;
            updates.push(db.prepare('UPDATE gh_repos SET triage_attempts=triage_attempts+1, updated_at=? WHERE repo_id=?').bind(nowIso, repo.repo_id));
            continue;
          }
          const entryId = await insertKnowledgeEntry(db, { ...item, name, category, importance, summary: cleanSummary }, repo, nowIso);
          stats.inserted.push({ repo: repo.full_name, name, category, importance, stars: repo.stars });
          const discoveredVia = safeParseArray<string>(repo.source_keys_json).filter(key => key.startsWith('awesome:'));
          const auditReason = discoveredVia.length
            ? `GitHub Awesome 精选目录挖掘新增：${repo.full_name}（来源 ${discoveredVia.join(', ')}；AI 判定 ${category}）`
            : `GitHub 榜单监控新增：${repo.full_name}（AI 判定 ${category}）`;
          updates.push(db.prepare("UPDATE gh_repos SET triage_status='processed', ai_related=1, candidate_name=?, category=?, importance=?, summary=?, attributes_json=?, decision='inserted', decision_reason=?, kg_entry_id=?, processed_at=?, updated_at=? WHERE repo_id=?")
            .bind(name, category, importance, cleanSummary, JSON.stringify(item.attributes), auditReason, entryId, nowIso, nowIso, repo.repo_id));
        }
        for (const group of chunk(updates, 50)) await db.batch(group);
      }
    }
    if (stats.errors.length) status = 'partial';
  } catch (error) {
    status = 'failed';
    stats.errors.push(error instanceof Error ? error.message : 'monitor_failed');
  }
  await db.prepare('UPDATE gh_monitor_runs SET finished_at=?, status=?, stats_json=?, error=? WHERE id=?')
    .bind(new Date().toISOString(), status, JSON.stringify(stats), stats.errors.length ? stats.errors.slice(0, 8).join('; ') : null, runId).run();
  return { id: runId, trigger: options.trigger, status, stats, ...(stats.errors.length ? { error: stats.errors.slice(0, 8).join('; ') } : {}) };
}

function safeParseArray<T = string>(value: string): T[] {
  try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed as T[] : []; } catch { return []; }
}

function monitorJson(value: unknown, status = 200) {
  return new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}

/** Admin-only status/manual-run API. Scheduled execution is handled by the Worker's scheduled() handler. */
export async function serveGithubMonitor(request: Request, url: URL, env: GithubMonitorEnv, secret: string | undefined, matches: (a: string, b: string) => Promise<boolean>) {
  const base = '/api/v1/github-monitor';
  if (!secret || secret.length < 32) return monitorJson({ error: 'admin_unavailable' }, 503);
  if (!(await isAdmin(request, secret, matches))) return monitorJson({ error: 'unauthorized' }, 401);
  if (!env.DB) return monitorJson({ error: 'staging_database_not_configured' }, 503);
  if (url.pathname === base + '/status' && request.method === 'GET') {
    const [runs, counts, inserted, pending, readiness] = await Promise.all([
      env.DB.prepare('SELECT id, trigger, started_at, finished_at, status, stats_json, error FROM gh_monitor_runs ORDER BY started_at DESC LIMIT 12').all<any>(),
      env.DB.prepare('SELECT decision, COUNT(*) AS count FROM gh_repos GROUP BY decision').all<{ decision: string | null; count: number }>(),
      env.DB.prepare("SELECT r.full_name, r.html_url, r.stars, r.candidate_name, r.category, r.importance, r.decision_reason, r.kg_entry_id, r.processed_at FROM gh_repos r WHERE r.decision='inserted' ORDER BY r.processed_at DESC, r.stars DESC LIMIT 60").all(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM gh_repos WHERE triage_status='pending'").first<{ count: number }>(),
      env.DB.prepare("SELECT SUM(CASE WHEN triage_status='pending' AND github_created_at >= '2020-01-01' THEN 1 ELSE 0 END) AS ready, SUM(CASE WHEN triage_status='pending' AND (github_created_at IS NULL OR github_created_at < '2020-01-01') THEN 1 ELSE 0 END) AS awaiting, SUM(CASE WHEN triage_status='pending' AND source_keys_json LIKE '%\"awesome:%' THEN 1 ELSE 0 END) AS awesome FROM gh_repos").first<{ ready: number | null; awaiting: number | null; awesome: number | null }>(),
    ]);
    return monitorJson({
      sources: GITHUB_LEADERBOARD_SOURCES.map(({ key, title, kind, description, aiTopic }) => ({ key, title, kind, description, aiTopic: Boolean(aiTopic) })),
      awesomeSources: AWESOME_AI_SOURCES.map(({ key, repo, title, focus, stars }) => ({ key: `awesome:${key}`, repo, title, focus, starsAtSelection: stars, url: `https://github.com/${repo}`, role: 'discovery-source' })),
      awesomeSelection: { selectedOn: '2026-12-28', criterion: 'AI 相关、社区维护的 Awesome 目录，按 Star 总数取前 10；剔除泛项目合集和与 AI 无直接关系的仓库', linkedRepoMetadataBudget: AWESOME_METADATA_MAX_PER_RUN, linkedRepoMinStars: AWESOME_MIN_STARS },
      schedule: { cron: '0 0 * * *', timezone: 'UTC', everyHours: 24 },
      configured: { ai: Boolean(env.AI_API_KEY ?? env.OPENAI_API_KEY ?? env.DEEPSEEK_API_KEY), githubToken: Boolean(env.GITHUB_TOKEN?.trim()) },
      counts: Object.fromEntries(counts.results.map(row => [row.decision ?? 'pending', Number(row.count)])),
      pending: Number(pending?.count ?? 0),
      triageReady: Number(readiness?.ready ?? 0),
      awaitingMetadata: Number(readiness?.awaiting ?? 0),
      awesomePending: Number(readiness?.awesome ?? 0),
      inserted: inserted.results,
      runs: runs.results.map(row => ({ id: row.id, trigger: row.trigger, startedAt: row.started_at, finishedAt: row.finished_at, status: row.status, stats: safeParseJson(row.stats_json, {}), error: row.error })),
    });
  }
  if (url.pathname === base + '/run' && request.method === 'POST') {
    let limit: number | undefined;
    if (request.headers.get('content-type')?.includes('application/json') && request.body) {
      try { const body = await request.json() as { limit?: unknown }; if (typeof body?.limit === 'number' && Number.isFinite(body.limit)) limit = Math.min(60, Math.max(1, Math.trunc(body.limit))); } catch { return monitorJson({ error: 'invalid_json' }, 400); }
    }
    const run = await runGithubMonitor(env, { trigger: 'manual', ...(limit ? { maxTriage: limit } : {}) });
    if (run.error === 'already_running') return monitorJson({ error: 'already_running', run }, 409);
    return monitorJson({ run }, run.status === 'failed' ? 502 : 200);
  }
  return monitorJson({ error: 'not_found' }, 404);
}

function safeParseJson(value: string, fallback: unknown) {
  try { return JSON.parse(value); } catch { return fallback; }
}
