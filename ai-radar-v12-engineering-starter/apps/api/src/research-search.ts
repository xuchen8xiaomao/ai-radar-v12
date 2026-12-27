import type { KnowledgeAiConfig } from './knowledge-ai.ts';
import { isPrivateHostname, normalizeHttpUrl } from './research-content.ts';

/** One page returned by the configured real-time Search API, already normalized for storage/prompting. */
export type WebSearchHit = {
  title: string;
  url: string;
  siteName: string;
  publishedDate: string | null;
  excerpt: string;
  content: string;
};

export type WebSearchError = 'search_not_configured' | 'search_unavailable' | 'search_invalid_response' | 'search_rejected' | 'search_rate_limited' | 'search_auth_failed' | 'search_timeout';
export type WebSearchOutcome =
  | { ok: true; query: string; hits: WebSearchHit[]; searchedAt: string }
  | { ok: false; error: WebSearchError };

/** Hard limit enforced by the configured search gateway: "缺少 query：需是非空字符串，长度不超过 128". */
export const SEARCH_QUERY_MAX_CHARS = 128;
const TRACKING_PARAMS = /^(?:utm_.+|trk|trkCampaign|fbclid|gclid|mc_cid|mc_eid|spm|ref|referrer)$/i;

function queryClean(value: string, max: number) {
  return cleanInline(value
    .replace(/https?:\/\/[^\s<>"'`]+/gi, ' ')
    .replace(/\[[^\]]*S\d+[^\]]*\]/gi, ' ')
    .replace(/[`*_#>|]+/g, ' '), max);
}

function queryFocus(value: string, max: number) {
  const cleaned = queryClean(value, 800);
  const sentences = cleaned.split(/(?<=[。！？!?；;])/u).map(sentence => sentence.trim()).filter(Boolean);
  const questions = sentences.filter(sentence => /[？?]|(?:什么|为什么|如何|怎么|怎样|是否|能否|可否|意味着|吗|呢|哪一个|哪些|多少)/.test(sentence));
  const focus = questions.length ? questions.slice(-2).join(' ') : sentences.at(-1) ?? cleaned;
  return queryClean(focus, max);
}

/**
 * Build a compact search query that fits the gateway's 128-character limit. Long user messages often contain
 * pasted analysis plus a final question; searching the first 180 raw characters used to exceed the limit and fail.
 * Prefer the latest question sentence(s), fall back to the previous question for tiny follow-ups, and keep the title.
 */
export function buildTurnSearchQuery(title: string, previousUser: string | null | undefined, current: string) {
  const cleanTitle = queryClean(title, 64);
  const currentFocus = queryFocus(current, 160);
  const previousFocus = previousUser ? queryFocus(previousUser, 120) : '';
  let focus = currentFocus;
  if (!focus || focus.length < 22) focus = [previousFocus, currentFocus].filter(Boolean).join(' ');
  return `${cleanTitle ? cleanTitle + ' ' : ''}${focus}`.slice(0, SEARCH_QUERY_MAX_CHARS).trim();
}

/**
 * Normalize a search-result link for storage. Search gateways often append `#1` and tracking parameters;
 * those are removed so the same page is not added as several sources. Private-network targets are discarded.
 */
export function cleanSearchUrl(raw: unknown): string | null {
  const normalized = normalizeHttpUrl(raw);
  if (!normalized) return null;
  let url: URL;
  try { url = new URL(normalized); } catch { return null; }
  if (isPrivateHostname(url.hostname)) return null;
  url.hash = '';
  for (const key of [...url.searchParams.keys()]) if (TRACKING_PARAMS.test(key)) url.searchParams.delete(key);
  return url.toString();
}

/** Dedupe key: ignore scheme, `www.`, a trailing slash and ordering of remaining query parameters. */
export function searchUrlKey(raw: unknown): string {
  const cleaned = cleanSearchUrl(raw);
  if (!cleaned) return '';
  const url = new URL(cleaned);
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const params = [...url.searchParams.entries()].sort(([a, av], [b, bv]) => a.localeCompare(b) || av.localeCompare(bv));
  const query = params.length ? '?' + params.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join('&') : '';
  return `${host}${url.port ? ':' + url.port : ''}${path}${query}`;
}

function cleanInline(value: unknown, max: number) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

function cleanContent(value: unknown, max: number) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
}

function normalizeDate(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return match[0];
}

/**
 * Call the configured DeepSeek-compatible Search API with `need_content:true`. The provider returns a readable
 * full-text extract for each result, letting a research turn use current web pages as grounded evidence.
 */
export async function searchWeb(options: {
  query: string;
  config?: KnowledgeAiConfig;
  count?: number;
  now?: Date;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}): Promise<WebSearchOutcome> {
  const endpoint = options.config?.searchUrl?.trim();
  if (!endpoint) return { ok: false, error: 'search_not_configured' };
  // Never forward more than the gateway accepts, even if a caller built a longer query itself.
  const query = cleanInline(options.query, SEARCH_QUERY_MAX_CHARS);
  if (!query) return { ok: false, error: 'search_invalid_response' };
  const apiKey = options.config?.searchApiKey?.trim() || options.config?.apiKey?.trim();
  if (!apiKey) return { ok: false, error: 'search_unavailable' };
  const count = Math.min(8, Math.max(1, Math.trunc(options.count ?? 5)));
  let response: Response;
  try {
    response = await (options.fetchImpl ?? fetch)(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query, count, need_content: true }),
      signal: AbortSignal.timeout(options.timeoutMs ?? 20_000),
    });
  } catch (error) {
    const name = (error as { name?: string })?.name;
    return { ok: false, error: name === 'TimeoutError' || name === 'AbortError' ? 'search_timeout' : 'search_unavailable' };
  }
  if (!response.ok) {
    if (response.status === 400 || response.status === 422) return { ok: false, error: 'search_rejected' };
    if (response.status === 429) return { ok: false, error: 'search_rate_limited' };
    if (response.status === 401 || response.status === 403) return { ok: false, error: 'search_auth_failed' };
    return { ok: false, error: 'search_unavailable' };
  }
  let payload: unknown;
  try { payload = await response.json(); } catch { return { ok: false, error: 'search_invalid_response' }; }
  const rawResults = payload && typeof payload === 'object' ? (payload as { results?: unknown }).results : undefined;
  if (!Array.isArray(rawResults)) return { ok: false, error: 'search_invalid_response' };

  const hits: WebSearchHit[] = [];
  const seen = new Set<string>();
  for (const raw of rawResults) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const url = cleanSearchUrl(item.url);
    const title = cleanInline(item.title, 200);
    if (!url || !title) continue;
    const key = searchUrlKey(url);
    if (!key || seen.has(key)) continue;
    const rawContent = [item.content, item.summary, item.snippet].find(value => typeof value === 'string' && value.trim());
    const content = cleanContent(rawContent, 24_000);
    if (!content) continue;
    const rawExcerpt = [item.snippet, item.summary, item.content].find(value => typeof value === 'string' && value.trim());
    const excerpt = cleanInline(rawExcerpt, 360) || cleanInline(content, 360);
    if (!excerpt) continue;
    let host = '';
    try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { /* url was validated above */ }
    seen.add(key);
    hits.push({
      title, url,
      siteName: cleanInline(item.site_name, 80) || host || '网页',
      publishedDate: normalizeDate(item.date),
      excerpt, content,
    });
    if (hits.length >= count) break;
  }
  return { ok: true, query, hits, searchedAt: (options.now ?? new Date()).toISOString() };
}
