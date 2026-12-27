/**
 * Safe, dependency-free evidence ingestion for the knowledge compounding workspace.
 * Everything fetched here is untrusted reference material: it is only stored as text and never executed.
 */

export const SOURCE_LIMITS = {
  urlLength: 2048,
  titleLength: 200,
  articleChars: 30_000,
  readableChars: 24_000,
  responseBytes: 1_800_000,
  redirects: 4,
  timeoutMs: 18_000,
} as const;

export type SourceReadError =
  | 'invalid_url'
  | 'blocked_url'
  | 'source_fetch_failed'
  | 'source_unreadable'
  | 'unsupported_content_type'
  | 'payload_too_large';

export type ReadableSource = { title: string; url: string; content: string; excerpt: string };
export type SourceReadResult = { ok: true; value: ReadableSource } | { ok: false; error: SourceReadError };
export type ArticleInput = { title: string; content: string; excerpt: string };
export type ArticleParseResult = { ok: true; value: ArticleInput } | { ok: false; error: 'invalid_article' };

const HTML_TYPES = new Set(['text/html', 'application/xhtml+xml']);
const TEXT_TYPES = new Set(['text/plain', 'text/markdown', 'text/x-markdown']);
const REDIRECTS = new Set([301, 302, 303, 307, 308]);

function cleanSpace(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

/** Validate an http(s) URL and strip its fragment. Credentials are never accepted. */
export function normalizeHttpUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const raw = value.trim();
  if (!raw || raw.length > SOURCE_LIMITS.urlLength) return null;
  try {
    const url = new URL(raw);
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || !url.hostname || url.username || url.password) return null;
    url.hash = '';
    return url.toString();
  } catch { return null; }
}

function privateIpv4(host: string) {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!match) return true;
  const parts = match.slice(1).map(Number);
  if (parts.some(part => part > 255)) return true;
  const [a, b, c] = parts;
  return a === 0 || a === 10 || a === 127 || a >= 224
    || (a === 100 && b >= 64 && b <= 127)
    || (a === 169 && b === 254)
    || (a === 172 && b >= 16 && b <= 31)
    || (a === 192 && b === 0 && (c === 0 || c === 2))
    || (a === 192 && b === 168)
    || (a === 198 && (b === 18 || b === 19))
    || (a === 198 && b === 51 && c === 100)
    || (a === 203 && b === 0 && c === 113);
}

/** Block localhost, single-label intranet hosts, private/reserved IPv4 and IPv6 literals. */
export function isPrivateHostname(rawHostname: string) {
  const host = rawHostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (!host) return true;
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') ||
      host.endsWith('.internal') || host.endsWith('.home.arpa') || host.endsWith('.lan')) return true;
  if (host.includes(':')) return true; // IPv6 literals are rejected outright for this reader.
  if (/^\d+(?:\.\d+){0,3}$/.test(host)) return privateIpv4(host);
  return !host.includes('.');
}

function urlError(raw: string): SourceReadError | null {
  if (!normalizeHttpUrl(raw)) return 'invalid_url';
  const url = new URL(raw);
  return isPrivateHostname(url.hostname) ? 'blocked_url' : null;
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ',
  ndash: '–', mdash: '—', hellip: '…', middot: '·', bull: '•', copy: '©', reg: '®', trade: '™',
  lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', times: '×', divide: '÷',
  zwj: '', zwnj: '', shy: '',
};

export function decodeHtmlEntities(value: string) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (whole, entity: string) => {
    if (entity[0] === '#') {
      const hex = entity[1]?.toLowerCase() === 'x';
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return whole;
      try { return String.fromCodePoint(code); } catch { return whole; }
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? whole;
  });
}

function metaContents(html: string, wanted: string[]) {
  const found: string[] = [];
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const key = /\b(?:property|name|itemprop)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i.exec(tag);
    if (!key) continue;
    const name = (key[1] ?? key[2] ?? key[3] ?? '').toLowerCase();
    if (!wanted.includes(name)) continue;
    const content = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(tag);
    const value = content ? content[1] ?? content[2] ?? content[3] ?? '' : '';
    if (value.trim()) found.push(value);
  }
  return found;
}

function pageTitle(html: string, fallback: string) {
  const candidates = [
    ...metaContents(html, ['og:title', 'twitter:title']),
    ...(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) ?? []).slice(1),
  ];
  for (const candidate of candidates) {
    const title = cleanSpace(decodeHtmlEntities(candidate.replace(/<[^>]*>/g, ' ')));
    if (title) return title.slice(0, SOURCE_LIMITS.titleLength);
  }
  return fallback;
}

function readableLines(fragment: string) {
  const text = fragment
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|canvas|template|iframe|object|embed|form|select|nav|footer|aside|header|button)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<(?:br|hr)\b[^>]*>/gi, '\n')
    .replace(/<li\b[^>]*>/gi, '\n• ')
    .replace(/<\/(?:p|div|section|article|main|li|ul|ol|h[1-6]|tr|table|blockquote|pre|figure|figcaption|dt|dd|dl)\s*>/gi, '\n')
    .replace(/<[^>]*>/g, ' ');
  return decodeHtmlEntities(text)
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t\f\v\u00a0]+/g, ' ')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function mainFragment(html: string) {
  const articles = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article\s*>/gi)].map(match => match[1]);
  const mains = [...html.matchAll(/<main\b[^>]*>([\s\S]*?)<\/main\s*>/gi)].map(match => match[1]);
  const roleMains = [...html.matchAll(/<div\b[^>]*\brole\s*=\s*["']main["'][^>]*>([\s\S]*?)<\/div\s*>/gi)].map(match => match[1]);
  const body = (/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i.exec(html) ?? [undefined, html])[1] ?? html;
  for (const group of [articles, mains, roleMains]) {
    const candidate = group.map(readableLines).sort((a, b) => b.length - a.length)[0];
    if (candidate && candidate.length >= 180) return candidate;
  }
  return readableLines(body);
}

/** Turn an HTML page into readable text. Good enough for articles, docs and server-rendered product pages. */
export function extractHtmlContent(html: string, requestedUrl: string): { title: string; content: string } {
  let hostname = '网页资料';
  try { hostname = new URL(requestedUrl).hostname.replace(/^www\./, ''); } catch { /* keep fallback */ }
  const title = pageTitle(html, hostname);
  const content = mainFragment(html.replace(/<!--[\s\S]*?-->/g, ' ')).slice(0, SOURCE_LIMITS.readableChars).trim();
  return { title, content };
}

function excerptOf(content: string) {
  return content.replace(/\s+/g, ' ').trim().slice(0, 320);
}

async function readTextLimited(response: Response): Promise<{ ok: true; text: string } | { ok: false; error: 'payload_too_large' | 'source_unreadable' }> {
  const declared = Number(response.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > SOURCE_LIMITS.responseBytes) return { ok: false, error: 'payload_too_large' };
  if (!response.body) {
    try {
      const text = await response.text();
      return new TextEncoder().encode(text).length > SOURCE_LIMITS.responseBytes ? { ok: false, error: 'payload_too_large' } : { ok: true, text };
    } catch { return { ok: false, error: 'source_unreadable' }; }
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > SOURCE_LIMITS.responseBytes) { await reader.cancel(); return { ok: false, error: 'payload_too_large' }; }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { ok: true, text };
  } catch { return { ok: false, error: 'source_unreadable' }; } finally { reader.releaseLock(); }
}

/**
 * Fetch a public web page and extract its main readable text. Redirects are followed manually so every hop is
 * checked against the private-network deny list. Binary and oversized responses are rejected.
 */
export async function readUrlSource(rawUrl: unknown, options: { fetchImpl?: typeof fetch } = {}): Promise<SourceReadResult> {
  const first = normalizeHttpUrl(rawUrl);
  if (!first) return { ok: false, error: 'invalid_url' };
  let current = first;
  const fetchImpl = options.fetchImpl ?? fetch;
  for (let hop = 0; hop <= SOURCE_LIMITS.redirects; hop += 1) {
    const error = urlError(current);
    if (error) return { ok: false, error };
    let response: Response;
    try {
      response = await fetchImpl(current, {
        method: 'GET',
        redirect: 'manual',
        headers: {
          accept: 'text/html,application/xhtml+xml,text/plain,text/markdown;q=0.9,*/*;q=0.1',
          'accept-language': 'zh-CN,zh;q=0.9,en;q=0.7',
          'user-agent': 'Mozilla/5.0 (compatible; AI Radar Research Reader/1.0)',
        },
        signal: AbortSignal.timeout(SOURCE_LIMITS.timeoutMs),
      });
    } catch { return { ok: false, error: 'source_fetch_failed' }; }
    if (REDIRECTS.has(response.status)) {
      const location = response.headers.get('location');
      if (!location || hop === SOURCE_LIMITS.redirects) return { ok: false, error: 'source_fetch_failed' };
      let next: string;
      try { next = new URL(location, current).toString(); } catch { return { ok: false, error: 'source_fetch_failed' }; }
      const normalized = normalizeHttpUrl(next);
      if (!normalized) return { ok: false, error: 'invalid_url' };
      current = normalized;
      continue;
    }
    if (!response.ok) return { ok: false, error: 'source_fetch_failed' };
    const contentType = (response.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
    const isHtml = HTML_TYPES.has(contentType) || (!contentType && /<html|<body|<article/i.test((await response.clone().text()).slice(0, 600)));
    const isText = TEXT_TYPES.has(contentType);
    if (!isHtml && !isText) return { ok: false, error: 'unsupported_content_type' };
    const body = await readTextLimited(response);
    if (!body.ok) return body;
    if (isHtml) {
      const extracted = extractHtmlContent(body.text, current);
      if (extracted.content.length < 80) return { ok: false, error: 'source_unreadable' };
      return { ok: true, value: { title: extracted.title, url: current, content: extracted.content, excerpt: excerptOf(extracted.content) } };
    }
    const content = body.text.replace(/\r\n?/g, '\n').trim().slice(0, SOURCE_LIMITS.readableChars);
    if (content.length < 80) return { ok: false, error: 'source_unreadable' };
    let hostname = '文本资料';
    try { hostname = new URL(current).hostname.replace(/^www\./, ''); } catch { /* keep fallback */ }
    const title = pageTitle(body.text, hostname);
    return { ok: true, value: { title, url: current, content, excerpt: excerptOf(content) } };
  }
  return { ok: false, error: 'source_fetch_failed' };
}

/** Validate a pasted article. The original wording is kept; only line endings and outer whitespace are normalized. */
export function normalizeArticleInput(input: unknown): ArticleParseResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, error: 'invalid_article' };
  const raw = input as Record<string, unknown>;
  if (typeof raw.title !== 'string' || typeof raw.content !== 'string') return { ok: false, error: 'invalid_article' };
  const title = cleanSpace(raw.title).slice(0, SOURCE_LIMITS.titleLength + 1);
  const content = raw.content.replace(/\r\n?/g, '\n').trim();
  if (!title || title.length > SOURCE_LIMITS.titleLength || content.length < 20 || content.length > SOURCE_LIMITS.articleChars)
    return { ok: false, error: 'invalid_article' };
  return { ok: true, value: { title, content, excerpt: excerptOf(content) } };
}
