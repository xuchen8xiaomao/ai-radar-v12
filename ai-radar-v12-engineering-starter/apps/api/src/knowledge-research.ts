import { isAdmin } from './knowledge-graph.ts';
import type { KnowledgeAiConfig } from './knowledge-ai.ts';
import { generateResearchReply, generateResearchReport, type ChatRole, type ResearchAiSource, type ResearchReportData, type ResearchKind } from './research-ai.ts';
import { isPrivateHostname, normalizeArticleInput, normalizeHttpUrl, readUrlSource, type ReadableSource, type SourceReadError } from './research-content.ts';
import { buildTurnSearchQuery, searchUrlKey, searchWeb, type WebSearchError, type WebSearchHit } from './research-search.ts';

const BASE = '/api/v1/research';
const MAX_BODY = 180_000;
const MAX_MESSAGE = 8_000;
const MAX_SESSION_TITLE = 120;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type SessionRow = { id: string; kind: ResearchKind; title: string; created_at: string; updated_at: string };
type MessageRow = { id: string; session_id: string; role: ChatRole; content: string; created_at: string };
type SourceRow = { id: string; session_id: string; kind: 'url' | 'article' | 'web'; title: string; url: string | null; content: string; excerpt: string; published_date: string | null; created_at: string };
type ReportStatus = 'draft' | 'archived';
type ReportRow = { id: string; session_id: string | null; kind: ResearchKind; title: string; subject: string; data_json: string; sources_json: string; status: ReportStatus; archived_at: string | null; created_at: string; updated_at: string };

export type PublicSource = { id: string; kind: SourceRow['kind']; title: string; url: string | null; excerpt: string; publishedDate: string | null; createdAt: string };
export type PublicMessage = { id: string; role: ChatRole; content: string; createdAt: string };
export type WebSearchInfo = {
  status: 'ok' | 'unavailable' | 'not_configured' | 'skipped';
  query?: string;
  resultCount?: number;
  addedCount?: number;
  reason?: WebSearchError;
};
export type StoredReport = {
  id: string;
  sessionId: string | null;
  kind: ResearchKind;
  title: string;
  subject: string;
  oneLiner: string;
  data: ResearchReportData;
  sources: PublicSource[];
  citedSourceIds: string[];
  status: ReportStatus;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

const REPORT_COLUMNS = 'id, session_id, kind, title, subject, data_json, sources_json, status, archived_at, created_at, updated_at';

const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});
const unauthorized = () => json({ error: 'unauthorized' }, 401);
const validKind = (value: unknown): value is ResearchKind => value === 'product' || value === 'technology';

function cleanLine(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

function aiFailure(error: string) {
  const status = error === 'ai_timeout' ? 504 : error === 'ai_not_configured' || error === 'ai_demo_unavailable' ? 503 : 502;
  return json({ error }, status);
}

function sourceFailure(error: SourceReadError) {
  return json({ error }, error === 'invalid_url' || error === 'blocked_url' ? 400 : 422);
}

async function readRequestJson(request: Request): Promise<{ ok: true; value: Record<string, unknown> } | { ok: false; status: 400 | 413 }> {
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_BODY) return { ok: false, status: 413 };
  const reader = request.body?.getReader();
  if (!reader) return { ok: false, status: 400 };
  const decoder = new TextDecoder();
  let bytes = 0;
  let raw = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY) { await reader.cancel(); return { ok: false, status: 413 }; }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? { ok: true, value: parsed as Record<string, unknown> }
      : { ok: false, status: 400 };
  } catch { return { ok: false, status: 400 }; } finally { reader.releaseLock(); }
}

async function readBodyOrFail(request: Request): Promise<{ ok: true; value: Record<string, unknown> } | { ok: false; response: Response }> {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return { ok: false, response: json({ error: 'expected_json' }, 415) };
  const parsed = await readRequestJson(request);
  if (!parsed.ok) return { ok: false, response: json({ error: parsed.status === 413 ? 'payload_too_large' : 'invalid_json' }, parsed.status) };
  return parsed;
}

const toPublicSource = (row: Pick<SourceRow, 'id' | 'kind' | 'title' | 'url' | 'excerpt' | 'published_date' | 'created_at'>): PublicSource => ({
  id: row.id, kind: row.kind, title: row.title, url: row.url, excerpt: row.excerpt,
  publishedDate: row.published_date ?? null, createdAt: row.created_at,
});
const toPublicMessage = (row: Pick<MessageRow, 'id' | 'role' | 'content' | 'created_at'>): PublicMessage => ({
  id: row.id, role: row.role, content: row.content, createdAt: row.created_at,
});
const toAiSource = (row: SourceRow): ResearchAiSource => ({
  id: row.id, kind: row.kind, title: row.title, url: row.url, excerpt: row.excerpt, content: row.content, publishedDate: row.published_date ?? null,
});

function parseStoredArray<T>(raw: string): T[] {
  try { const value = JSON.parse(raw); return Array.isArray(value) ? value as T[] : []; } catch { return []; }
}

function toStoredReport(row: ReportRow): StoredReport {
  let data: ResearchReportData;
  try { data = JSON.parse(row.data_json) as ResearchReportData; } catch { throw new Error('Stored report is unreadable'); }
  // Sources saved before migration 0017 have no publishedDate; normalize snapshots for old and new reports alike.
  const sources = parseStoredArray<PublicSource>(row.sources_json).map(source => ({ ...source, publishedDate: source.publishedDate ?? null }));
  const cited = Array.isArray(data.sourceIds) ? data.sourceIds : [];
  return {
    id: row.id, sessionId: row.session_id, kind: row.kind, title: row.title, subject: row.subject,
    oneLiner: 'oneLiner' in data ? data.oneLiner : '', data, sources, citedSourceIds: cited,
    status: row.status, archivedAt: row.archived_at, createdAt: row.created_at, updatedAt: row.updated_at,
  };
}

async function sessionRow(db: D1Database, id: string) {
  return db.prepare('SELECT id, kind, title, created_at, updated_at FROM kr_sessions WHERE id = ?').bind(id).first<SessionRow>();
}

async function sessionBundle(db: D1Database, id: string) {
  const session = await sessionRow(db, id);
  if (!session) return null;
  const [messages, sources, reports] = await Promise.all([
    db.prepare('SELECT id, session_id, role, content, created_at FROM kr_messages WHERE session_id = ? ORDER BY created_at ASC, rowid ASC').bind(id).all<MessageRow>(),
    db.prepare('SELECT id, session_id, kind, title, url, content, excerpt, published_date, created_at FROM kr_sources WHERE session_id = ? ORDER BY created_at ASC, rowid ASC').bind(id).all<SourceRow>(),
    db.prepare('SELECT id, title, status, archived_at, created_at FROM kr_reports WHERE session_id = ? ORDER BY created_at DESC, rowid DESC').bind(id).all<{ id: string; title: string; status: ReportStatus; archived_at: string | null; created_at: string }>(),
  ]);
  return { session, messages: messages.results, sources: sources.results, reports: reports.results };
}

function sessionResponse(bundle: NonNullable<Awaited<ReturnType<typeof sessionBundle>>>) {
  return {
    id: bundle.session.id, kind: bundle.session.kind, title: bundle.session.title,
    createdAt: bundle.session.created_at, updatedAt: bundle.session.updated_at,
    messages: bundle.messages.map(toPublicMessage),
    sources: bundle.sources.map(toPublicSource),
    reports: bundle.reports.map(row => ({ id: row.id, title: row.title, status: row.status, archivedAt: row.archived_at, createdAt: row.created_at })),
  };
}

async function ingestUrl(db: D1Database, sessionId: string, rawUrl: unknown, existing: SourceRow[], now: string): Promise<
  | { ok: true; row: SourceRow; duplicate: boolean }
  | { ok: false; error: SourceReadError }
> {
  const normalized = normalizeHttpUrl(rawUrl);
  if (!normalized) return { ok: false, error: 'invalid_url' };
  if (isPrivateHostname(new URL(normalized).hostname)) return { ok: false, error: 'blocked_url' };
  const already = existing.find(source => source.url === normalized);
  if (already) return { ok: true, row: already, duplicate: true };
  const read = await readUrlSource(normalized);
  if (!read.ok) return read;
  const value: ReadableSource = read.value;
  const duplicate = existing.find(source => source.url === value.url);
  if (duplicate) return { ok: true, row: duplicate, duplicate: true };
  const row: SourceRow = {
    id: crypto.randomUUID(), session_id: sessionId, kind: 'url', title: value.title, url: value.url,
    content: value.content, excerpt: value.excerpt, published_date: null, created_at: now,
  };
  await db.prepare('INSERT INTO kr_sources (id, session_id, kind, title, url, content, excerpt, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(row.id, row.session_id, row.kind, row.title, row.url, row.content, row.excerpt, row.created_at).run();
  return { ok: true, row, duplicate: false };
}

function extractUrls(content: string) {
  const matches = content.match(/https?:\/\/[^\s<>"'`]+/gi) ?? [];
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const raw of matches) {
    let candidate = raw.replace(/[.,;:!?，。；：！？、）】》]+$/g, '');
    // Keep parentheses/brackets that belong to the URL (for example Wikipedia titles); only trim unmatched closers.
    while (candidate.endsWith(')')) {
      const open = candidate.split('(').length - 1; const close = candidate.split(')').length - 1;
      if (close <= open) break;
      candidate = candidate.slice(0, -1).replace(/[.,;:!?]+$/g, '');
    }
    while (candidate.endsWith(']')) {
      const open = candidate.split('[').length - 1; const close = candidate.split(']').length - 1;
      if (close <= open) break;
      candidate = candidate.slice(0, -1).replace(/[.,;:!?]+$/g, '');
    }
    const normalized = normalizeHttpUrl(candidate);
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized); urls.push(normalized);
    if (urls.length >= 3) break;
  }
  return urls;
}

/** Remove links/markup so search queries describe the research question rather than URL syntax. */
function compactQuery(value: string, max: number) {
  return cleanLine(value
    .replace(/https?:\/\/[^\s<>"'`]+/gi, ' ')
    .replace(/\[S\d+\]/gi, ' ')
    .replace(/[`*_#>]+/g, ' '))
    .slice(0, max).trim();
}

function reportSearchQuery(kind: ResearchKind, title: string) {
  return kind === 'product'
    ? `${compactQuery(title, 96)} 产品 功能 用户 商业模式 最新信息`
    : `${compactQuery(title, 96)} 技术 原理 官方文档 最新进展`;
}

async function searchAndStore(db: D1Database, sessionId: string, query: string, existing: SourceRow[], config: KnowledgeAiConfig | undefined, count = 5): Promise<{ info: WebSearchInfo; added: SourceRow[] }> {
  if (!config?.searchUrl?.trim()) return { info: { status: 'not_configured', query }, added: [] };
  const result = await searchWeb({ query, config, count });
  if (!result.ok) {
    const reason = result.error === 'search_not_configured' ? 'search_unavailable' : result.error;
    return { info: { status: result.error === 'search_not_configured' ? 'not_configured' : 'unavailable', query, reason }, added: [] };
  }
  const seen = new Set(existing.map(source => source.url ? searchUrlKey(source.url) : '').filter(Boolean));
  const now = new Date().toISOString();
  const added: SourceRow[] = [];
  for (const hit of result.hits) {
    const key = searchUrlKey(hit.url);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    added.push(webSourceRow(sessionId, hit, now));
  }
  if (added.length) {
    await db.batch([
      ...added.map(row => db.prepare('INSERT INTO kr_sources (id, session_id, kind, title, url, content, excerpt, published_date, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(row.id, row.session_id, row.kind, row.title, row.url, row.content, row.excerpt, row.published_date, row.created_at)),
      db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, sessionId),
    ]);
  }
  return { info: { status: 'ok', query: result.query, resultCount: result.hits.length, addedCount: added.length }, added };
}

function webSourceRow(sessionId: string, hit: WebSearchHit, now: string): SourceRow {
  return {
    id: crypto.randomUUID(), session_id: sessionId, kind: 'web', title: hit.title, url: hit.url,
    content: hit.content, excerpt: hit.excerpt, published_date: hit.publishedDate, created_at: now,
  };
}

async function listSessions(db: D1Database, kind?: ResearchKind) {
  const sql = `SELECT s.id, s.kind, s.title, s.created_at, s.updated_at,
      (SELECT COUNT(*) FROM kr_messages m WHERE m.session_id = s.id) AS message_count,
      (SELECT COUNT(*) FROM kr_sources src WHERE src.session_id = s.id) AS source_count,
      (SELECT COUNT(*) FROM kr_reports r WHERE r.session_id = s.id) AS report_count,
      (SELECT COUNT(*) FROM kr_reports r WHERE r.session_id = s.id AND r.status = 'archived') AS archived_count,
      (SELECT m.content FROM kr_messages m WHERE m.session_id = s.id ORDER BY m.created_at DESC, m.rowid DESC LIMIT 1) AS last_message
    FROM kr_sessions s ${kind ? 'WHERE s.kind = ?' : ''}
    ORDER BY s.updated_at DESC, s.rowid DESC LIMIT 100`;
  const statement = kind ? db.prepare(sql).bind(kind) : db.prepare(sql);
  const result = await statement.all<SessionRow & { message_count: number; source_count: number; report_count: number; archived_count: number; last_message: string | null }>();
  return result.results.map(row => ({
    id: row.id, kind: row.kind, title: row.title, createdAt: row.created_at, updatedAt: row.updated_at,
    messageCount: Number(row.message_count), sourceCount: Number(row.source_count), reportCount: Number(row.report_count),
    archivedCount: Number(row.archived_count),
    lastMessage: row.last_message ? cleanLine(row.last_message).slice(0, 140) : null,
  }));
}

/**
 * Private research workspace API. Authentication reuses the existing knowledge-graph admin cookie and secret.
 * All routes, including reads, require an authenticated admin; no AI or fetch happens before that check.
 */
export async function serveKnowledgeResearch(
  request: Request,
  url: URL,
  db: D1Database | undefined,
  secret: string | undefined,
  matches: (a: string, b: string) => Promise<boolean>,
  aiConfig?: KnowledgeAiConfig,
) {
  const path = url.pathname;
  if (path !== BASE && !path.startsWith(BASE + '/')) return json({ error: 'not_found' }, 404);
  if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
  if (!(await isAdmin(request, secret, matches))) return unauthorized();
  if (!db) return json({ error: 'research_not_configured' }, 503);

  const suffix = path.slice(BASE.length).replace(/\/+$/, '');
  const parts = suffix.split('/').filter(Boolean).map(part => { try { return decodeURIComponent(part); } catch { return part; } });
  const method = request.method;

  if (parts.length === 1 && parts[0] === 'capabilities') {
    if (method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
    return json({ webSearch: { configured: Boolean(aiConfig?.searchUrl?.trim()) } });
  }

  // ── Sessions ────────────────────────────────────────────────────────────────
  if (parts.length === 1 && parts[0] === 'sessions') {
    if (method === 'GET') {
      const kind = url.searchParams.get('kind');
      if (kind !== null && !validKind(kind)) return json({ error: 'invalid_kind' }, 400);
      return json({ items: await listSessions(db, kind ?? undefined) });
    }
    if (method === 'POST') {
      const body = await readBodyOrFail(request);
      if (!body.ok) return body.response;
      const input = body.value;
      if (!validKind(input.kind)) return json({ error: 'invalid_kind' }, 400);
      let title = typeof input.title === 'string' ? cleanLine(input.title) : '';
      let rawUrl = typeof input.url === 'string' ? input.url.trim() : '';
      if (!rawUrl && /^https?:\/\//i.test(title)) { rawUrl = title; title = ''; }
      if (title.length > MAX_SESSION_TITLE) return json({ error: 'invalid_title' }, 400);
      const rawArticle = input.article;
      const now = new Date().toISOString();
      const id = crypto.randomUUID();

      if (rawUrl) {
        if (!normalizeHttpUrl(rawUrl)) return json({ error: 'invalid_url' }, 400);
        if (isPrivateHostname(new URL(rawUrl).hostname)) return json({ error: 'blocked_url' }, 400);
        const read = await readUrlSource(rawUrl);
        if (!read.ok) return sourceFailure(read.error);
        const value = read.value;
        const finalTitle = title || cleanLine(value.title).slice(0, MAX_SESSION_TITLE) || new URL(value.url).hostname;
        if (!finalTitle) return json({ error: 'invalid_title' }, 400);
        await db.batch([
          db.prepare('INSERT INTO kr_sessions (id, kind, title, created_at, updated_at) VALUES (?, ?, ?, ?, ?)').bind(id, input.kind, finalTitle, now, now),
          db.prepare('INSERT INTO kr_sources (id, session_id, kind, title, url, content, excerpt, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            .bind(crypto.randomUUID(), id, 'url', value.title, value.url, value.content, value.excerpt, now),
        ]);
      } else if (rawArticle !== undefined) {
        let articleInput: unknown = rawArticle;
        if (rawArticle && typeof rawArticle === 'object' && !Array.isArray(rawArticle)) {
          const article = rawArticle as Record<string, unknown>;
          const articleTitle = typeof article.title === 'string' && cleanLine(article.title) ? article.title : title;
          articleInput = { ...article, title: articleTitle };
        }
        const parsed = normalizeArticleInput(articleInput);
        if (!parsed.ok) return json({ error: parsed.error }, 400);
        const finalTitle = title || cleanLine(parsed.value.title).slice(0, MAX_SESSION_TITLE);
        if (!finalTitle) return json({ error: 'invalid_title' }, 400);
        await db.batch([
          db.prepare('INSERT INTO kr_sessions (id, kind, title, created_at, updated_at) VALUES (?, ?, ?, ?, ?)').bind(id, input.kind, finalTitle, now, now),
          db.prepare('INSERT INTO kr_sources (id, session_id, kind, title, url, content, excerpt, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            .bind(crypto.randomUUID(), id, 'article', parsed.value.title, null, parsed.value.content, parsed.value.excerpt, now),
        ]);
      } else {
        if (title.length < 1) return json({ error: 'invalid_title' }, 400);
        await db.prepare('INSERT INTO kr_sessions (id, kind, title, created_at, updated_at) VALUES (?, ?, ?, ?, ?)').bind(id, input.kind, title, now, now).run();
      }
      const created = await sessionBundle(db, id);
      return created ? json({ item: sessionResponse(created) }, 201) : json({ error: 'research_unavailable' }, 500);
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  if (parts[0] === 'sessions' && parts.length >= 2) {
    const sessionId = parts[1];
    if (!UUID.test(sessionId)) return json({ error: 'session_not_found' }, 404);
    if (parts.length === 2) {
      if (method === 'GET') {
        const bundle = await sessionBundle(db, sessionId);
        return bundle ? json({ item: sessionResponse(bundle) }) : json({ error: 'session_not_found' }, 404);
      }
      if (method === 'DELETE') {
        if (!await sessionRow(db, sessionId)) return json({ error: 'session_not_found' }, 404);
        await db.batch([
          db.prepare('UPDATE kr_reports SET session_id = NULL WHERE session_id = ?').bind(sessionId),
          db.prepare('DELETE FROM kr_messages WHERE session_id = ?').bind(sessionId),
          db.prepare('DELETE FROM kr_sources WHERE session_id = ?').bind(sessionId),
          db.prepare('DELETE FROM kr_sessions WHERE id = ?').bind(sessionId),
        ]);
        return json({ ok: true, id: sessionId });
      }
      return json({ error: 'method_not_allowed' }, 405);
    }

    if (parts[2] === 'sources' && parts.length === 3) {
      if (method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      const body = await readBodyOrFail(request);
      if (!body.ok) return body.response;
      const bundle = await sessionBundle(db, sessionId);
      if (!bundle) return json({ error: 'session_not_found' }, 404);
      const input = body.value;
      const now = new Date().toISOString();
      const kind = input.kind ?? (input.url !== undefined ? 'url' : input.content !== undefined ? 'article' : '');
      if (kind === 'url') {
        const result = await ingestUrl(db, sessionId, input.url, bundle.sources, now);
        if (!result.ok) return sourceFailure(result.error);
        if (!result.duplicate) await db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, sessionId).run();
        return json({ item: toPublicSource(result.row), ...(result.duplicate ? { duplicate: true } : {}) }, result.duplicate ? 200 : 201);
      }
      if (kind === 'article') {
        const parsed = normalizeArticleInput(input);
        if (!parsed.ok) return json({ error: parsed.error }, 400);
        const row: SourceRow = {
          id: crypto.randomUUID(), session_id: sessionId, kind: 'article', title: parsed.value.title, url: null,
          content: parsed.value.content, excerpt: parsed.value.excerpt, published_date: null, created_at: now,
        };
        await db.batch([
          db.prepare('INSERT INTO kr_sources (id, session_id, kind, title, url, content, excerpt, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            .bind(row.id, sessionId, row.kind, row.title, row.url, row.content, row.excerpt, row.created_at),
          db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, sessionId),
        ]);
        return json({ item: toPublicSource(row) }, 201);
      }
      return json({ error: 'invalid_source_kind' }, 400);
    }

    if (parts[2] === 'messages' && parts.length === 3) {
      if (method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      const body = await readBodyOrFail(request);
      if (!body.ok) return body.response;
      if (typeof body.value.content !== 'string') return json({ error: 'invalid_message' }, 400);
      const content = body.value.content.replace(/\r\n?/g, '\n').trim();
      if (!content || content.length > MAX_MESSAGE) return json({ error: 'invalid_message' }, 400);
      const bundle = await sessionBundle(db, sessionId);
      if (!bundle) return json({ error: 'session_not_found' }, 404);
      const warnings: { url: string; error: SourceReadError }[] = [];
      const urls = extractUrls(content);
      let addedSources = false;
      for (const candidate of urls) {
        const result = await ingestUrl(db, sessionId, candidate, bundle.sources, new Date().toISOString());
        if (result.ok) {
          if (!result.duplicate) { bundle.sources.push(result.row); addedSources = true; }
        } else warnings.push({ url: candidate, error: result.error });
      }
      if (addedSources) await db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(new Date().toISOString(), sessionId).run();
      const onlyUrls = content.replace(/https?:\/\/[^\s<>"'`]+/gi, '').trim() === '';
      if (onlyUrls && warnings.length) return sourceFailure(warnings[0].error);

      // Real-time retrieval happens before every substantive turn, and the returned page extracts become
      // persistent, citable sources for this session. Pure URL messages already contributed their page.
      let webSearch: WebSearchInfo;
      if (onlyUrls) {
        webSearch = { status: 'skipped' };
      } else {
        const previousUser = bundle.messages.filter(message => message.role === 'user').slice(-1)[0];
        const query = buildTurnSearchQuery(bundle.session.title, previousUser?.content, content);
        const web = await searchAndStore(db, sessionId, query, bundle.sources, aiConfig, 5);
        bundle.sources.push(...web.added);
        webSearch = web.info;
      }

      const turns = [...bundle.messages.map(message => ({ role: message.role, content: message.content })), { role: 'user' as const, content }];
      const reply = await generateResearchReply({
        kind: bundle.session.kind, title: bundle.session.title, sources: bundle.sources.map(toAiSource), turns, config: aiConfig, retrieval: webSearch,
      });
      if (!reply.ok) return aiFailure(reply.error);
      const now = new Date().toISOString();
      const userMessage: MessageRow = { id: crypto.randomUUID(), session_id: sessionId, role: 'user', content, created_at: now };
      const assistantMessage: MessageRow = { id: crypto.randomUUID(), session_id: sessionId, role: 'assistant', content: reply.content, created_at: now };
      await db.batch([
        db.prepare('INSERT INTO kr_messages (id, session_id, role, content, created_at) VALUES (?, ?, ?, ?, ?)').bind(userMessage.id, sessionId, userMessage.role, userMessage.content, userMessage.created_at),
        db.prepare('INSERT INTO kr_messages (id, session_id, role, content, created_at) VALUES (?, ?, ?, ?, ?)').bind(assistantMessage.id, sessionId, assistantMessage.role, assistantMessage.content, assistantMessage.created_at),
        db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, sessionId),
      ]);
      return json({
        messages: [toPublicMessage(userMessage), toPublicMessage(assistantMessage)],
        sources: bundle.sources.map(toPublicSource), warnings, webSearch, provider: reply.provider,
      }, 201);
    }

    if (parts[2] === 'reports' && parts.length === 3) {
      if (method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      if (request.headers.get('content-length') !== '0' && request.body) {
        const type = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
        if (type) {
          if (type !== 'application/json') return json({ error: 'expected_json' }, 415);
          const parsedBody = await readRequestJson(request);
          if (!parsedBody.ok) return json({ error: parsedBody.status === 413 ? 'payload_too_large' : 'invalid_json' }, parsedBody.status);
        }
      }
      const bundle = await sessionBundle(db, sessionId);
      if (!bundle) return json({ error: 'session_not_found' }, 404);
      if (!bundle.messages.some(message => message.role === 'user') && bundle.sources.length === 0)
        return json({ error: 'nothing_to_synthesize' }, 409);
      // Refresh the evidence base at report time too, so a long-running conversation still captures recent pages.
      const webQuery = reportSearchQuery(bundle.session.kind, bundle.session.title);
      const web = await searchAndStore(db, sessionId, webQuery, bundle.sources, aiConfig, 6);
      bundle.sources.push(...web.added);
      const generated = await generateResearchReport({
        kind: bundle.session.kind, title: bundle.session.title,
        sources: bundle.sources.map(toAiSource),
        turns: bundle.messages.map(message => ({ role: message.role, content: message.content })), config: aiConfig, retrieval: web.info,
      });
      if (!generated.ok) return aiFailure(generated.error);
      const now = new Date().toISOString();
      const data = generated.data;
      const sources = bundle.sources.map(toPublicSource);
      const row: ReportRow = {
        id: crypto.randomUUID(), session_id: sessionId, kind: bundle.session.kind, title: data.title, subject: data.subject,
        data_json: JSON.stringify(data), sources_json: JSON.stringify(sources), status: 'draft', archived_at: null,
        created_at: now, updated_at: now,
      };
      // Generating creates an unarchived draft only. A newer draft replaces the previous draft of this session;
      // reports the user already archived remain untouched as snapshots. Archiving is an explicit separate action.
      await db.batch([
        db.prepare("DELETE FROM kr_reports WHERE session_id = ? AND status = 'draft'").bind(sessionId),
        db.prepare('INSERT INTO kr_reports (id, session_id, kind, title, subject, data_json, sources_json, status, archived_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
          .bind(row.id, row.session_id, row.kind, row.title, row.subject, row.data_json, row.sources_json, row.status, row.archived_at, row.created_at, row.updated_at),
        db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, sessionId),
      ]);
      return json({ item: toStoredReport(row), webSearch: web.info, provider: generated.provider }, 201);
    }
    return json({ error: 'not_found' }, 404);
  }

  // ── Knowledge pool: only explicitly archived reports are listed ─────────────
  if (parts.length === 1 && parts[0] === 'reports') {
    if (method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
    const kind = url.searchParams.get('kind');
    if (kind !== null && !validKind(kind)) return json({ error: 'invalid_kind' }, 400);
    const q = cleanLine(url.searchParams.get('q') ?? '').toLowerCase();
    if (q.length > 100) return json({ error: 'invalid_query' }, 400);
    const stmt = kind
      ? db.prepare(`SELECT ${REPORT_COLUMNS} FROM kr_reports WHERE status = 'archived' AND kind = ? ORDER BY COALESCE(archived_at, updated_at) DESC, rowid DESC LIMIT 200`).bind(kind)
      : db.prepare(`SELECT ${REPORT_COLUMNS} FROM kr_reports WHERE status = 'archived' ORDER BY COALESCE(archived_at, updated_at) DESC, rowid DESC LIMIT 200`);
    const rows = await stmt.all<ReportRow>();
    let items = rows.results.map(toStoredReport);
    if (q) items = items.filter(report => {
      const data = report.data as unknown as Record<string, unknown>;
      const tags = Array.isArray(data.tags) ? (data.tags as string[]).join(' ') : '';
      return `${report.title} ${report.subject} ${report.oneLiner} ${tags} ${JSON.stringify(data)}`.toLowerCase().includes(q);
    });
    return json({ items });
  }

  // Explicit user decision: promote a generated draft into the knowledge pool.
  if (parts[0] === 'reports' && parts.length === 3 && parts[2] === 'archive' && UUID.test(parts[1])) {
    if (method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    const reportId = parts[1];
    const row = await db.prepare(`SELECT ${REPORT_COLUMNS} FROM kr_reports WHERE id = ?`).bind(reportId).first<ReportRow>();
    if (!row) return json({ error: 'report_not_found' }, 404);
    if (row.status === 'archived') return json({ item: toStoredReport(row), alreadyArchived: true });
    const now = new Date().toISOString();
    await db.batch([
      db.prepare("UPDATE kr_reports SET status = 'archived', archived_at = ?, updated_at = ? WHERE id = ?").bind(now, now, reportId),
      ...(row.session_id ? [db.prepare('UPDATE kr_sessions SET updated_at = ? WHERE id = ?').bind(now, row.session_id)] : []),
    ]);
    return json({ item: toStoredReport({ ...row, status: 'archived', archived_at: now, updated_at: now }), alreadyArchived: false });
  }

  if (parts[0] === 'reports' && parts.length === 2 && UUID.test(parts[1])) {
    const reportId = parts[1];
    if (method === 'GET') {
      const row = await db.prepare(`SELECT ${REPORT_COLUMNS} FROM kr_reports WHERE id = ?`).bind(reportId).first<ReportRow>();
      return row ? json({ item: toStoredReport(row) }) : json({ error: 'report_not_found' }, 404);
    }
    if (method === 'DELETE') {
      const row = await db.prepare('SELECT id FROM kr_reports WHERE id = ?').bind(reportId).first<{ id: string }>();
      if (!row) return json({ error: 'report_not_found' }, 404);
      await db.prepare('DELETE FROM kr_reports WHERE id = ?').bind(reportId).run();
      return json({ ok: true, id: reportId });
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  return json({ error: 'not_found' }, 404);
}
