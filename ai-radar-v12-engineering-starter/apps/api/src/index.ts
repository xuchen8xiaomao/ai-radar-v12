import { serveTopicDocuments } from "./topic-documents.ts";
import { serveKnowledgeGraph } from "./knowledge-graph.ts";
import { serveKnowledgeResearch } from "./knowledge-research.ts";
import { runGithubMonitor, serveGithubMonitor } from "./github-monitor.ts";
import { isSourceId, listSources, recordSourceChecks, sourceHistory } from "./source-health.ts";

export interface Env {
  DB?: D1Database;
  INGEST_TOKEN?: string;
  TOPIC_DOCUMENTS_PASSWORD?: string;
  KNOWLEDGE_PASSWORD?: string;
  /** OpenAI-compatible provider for structured keyword generation. Secrets belong in Worker env, never in the repo. */
  AI_API_KEY?: string;
  AI_BASE_URL?: string;
  AI_MODEL?: string;
  /** Optional DeepSeek-compatible Search API endpoint (POST .../search) used BEFORE generation for web grounding. */
  AI_SEARCH_URL?: string;
  AI_SEARCH_API_KEY?: string;
  /** Explicit local-preview stand-in only. Never enable this on a production Worker. */
  AI_DEMO_MODE?: string;
  OPENAI_API_KEY?: string;
  DEEPSEEK_API_KEY?: string;
  /** Optional GitHub token for higher REST limits (Search: 30/min, Core: 5000/h). Unauthenticated still works. */
  GITHUB_TOKEN?: string;
  GITHUB_MONITOR_MAX_TRIAGE?: string;
  GITHUB_MONITOR_BATCH_SIZE?: string;
}

const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

function validUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !!url.hostname && !url.username && !url.password;
  } catch { return false; }
}
function text(value: unknown, max: number): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= max;
}
async function stableId(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, "0")).join("");
}
async function tokenMatches(provided: string, expected: string) {
  const [a, b] = await Promise.all([stableId(provided), stableId(expected)]);
  // Constant-time comparison over fixed-length hash outputs.
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}
async function isAuthorizedIngest(request: Request, env: Env) {
  if (!env.INGEST_TOKEN || env.INGEST_TOKEN.length < 24) return false;
  const auth = request.headers.get("authorization") || "";
  return auth.startsWith("Bearer ") && tokenMatches(auth.slice(7), env.INGEST_TOKEN);
}

type Source = { id: string; name: string; feed_url: string; language: string };
type Article = { source_id: string; title: string; summary: string; url: string; language: string; published_at: string };

function readLimit(url: URL, fallback: number) {
  const value = Number(url.searchParams.get("limit") || fallback);
  return Number.isFinite(value) ? Math.min(50, Math.max(1, Math.trunc(value) || fallback)) : fallback;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/v1/kg' || url.pathname.startsWith('/api/v1/kg/'))
      return serveKnowledgeGraph(request, url, env.DB, env.KNOWLEDGE_PASSWORD ?? env.TOPIC_DOCUMENTS_PASSWORD, tokenMatches, {
        apiKey: env.AI_API_KEY ?? env.OPENAI_API_KEY ?? env.DEEPSEEK_API_KEY,
        baseUrl: env.AI_BASE_URL,
        model: env.AI_MODEL,
        demoMode: env.AI_DEMO_MODE === 'true',
        searchUrl: env.AI_SEARCH_URL?.trim() || undefined,
        searchApiKey: env.AI_SEARCH_API_KEY,
      });
    if (url.pathname === '/api/v1/github-monitor' || url.pathname.startsWith('/api/v1/github-monitor/'))
      return serveGithubMonitor(request, url, env, env.KNOWLEDGE_PASSWORD ?? env.TOPIC_DOCUMENTS_PASSWORD, tokenMatches);
    if (url.pathname === '/api/v1/research' || url.pathname.startsWith('/api/v1/research/'))
      return serveKnowledgeResearch(request, url, env.DB, env.KNOWLEDGE_PASSWORD ?? env.TOPIC_DOCUMENTS_PASSWORD, tokenMatches, {
        apiKey: env.AI_API_KEY ?? env.OPENAI_API_KEY ?? env.DEEPSEEK_API_KEY,
        baseUrl: env.AI_BASE_URL,
        model: env.AI_MODEL,
        demoMode: env.AI_DEMO_MODE === 'true',
        searchUrl: env.AI_SEARCH_URL?.trim() || undefined,
        searchApiKey: env.AI_SEARCH_API_KEY,
      });
    if (url.pathname === '/api/v1/topic-documents' || url.pathname.startsWith('/api/v1/topic-documents/'))
      return serveTopicDocuments(request, url, env.DB, env.TOPIC_DOCUMENTS_PASSWORD ?? env.KNOWLEDGE_PASSWORD, tokenMatches);
    if (url.pathname === "/api/v1/health" && request.method === "GET")
      return json({ ok: true, environment: "preview", databaseConfigured: !!env.DB });

    if (url.pathname === "/api/v1/sources" && request.method === "GET") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      const result = await listSources(env.DB);
      return json({ items: result.results });
    }

    if (url.pathname === "/api/v1/source-checks" && request.method === "GET") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      const id = url.searchParams.get("source_id");
      if (!isSourceId(id)) return json({ error: "invalid_source" }, 400);
      const offset = Number(url.searchParams.get("offset") || 0);
      if (!Number.isSafeInteger(offset) || offset < 0 || offset > 1_000_000)
        return json({ error: "invalid_offset" }, 400);
      const result = await sourceHistory(env.DB, id, readLimit(url, 20), offset);
      return json({ items: result.results });
    }

    if (url.pathname === "/api/v1/internal/source-checks" && request.method === "POST") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      if (!env.INGEST_TOKEN || env.INGEST_TOKEN.length < 24) return json({ error: "ingest_disabled" }, 503);
      if (!(await isAuthorizedIngest(request, env))) return json({ error: "unauthorized" }, 401);
      if (!(request.headers.get("content-type") || "").toLowerCase().startsWith("application/json"))
        return json({ error: "expected_json" }, 415);
      if (Number(request.headers.get("content-length")) > 25000)
        return json({ error: "payload_too_large" }, 413);
      const body = await request.text();
      if (new TextEncoder().encode(body).length > 25000) return json({ error: "payload_too_large" }, 413);
      let input: unknown;
      try { input = JSON.parse(body); } catch { return json({ error: "invalid_json" }, 400); }
      if (!(await recordSourceChecks(env.DB, input, validUrl))) return json({ error: "invalid_report" }, 400);
      return json({ ok: true });
    }

    if (url.pathname === "/api/v1/articles" && request.method === "GET") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      const month = url.searchParams.get("collected_month");
      if (month !== null) {
        const after = url.searchParams.get("after") ?? "";
        if (!/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(month) || (after && !/^[a-f0-9]{64}$/.test(after)))
          return json({ error: "invalid_calendar_query" }, 400);
        const first = month + "-01";
        const result = await env.DB.prepare(
          `SELECT id, title, source_id, url, published_at, date(discovered_at, '+8 hours') AS day
            FROM articles
            WHERE published = 1 AND id > ?
              AND datetime(discovered_at) >= datetime(?, '-8 hours')
              AND datetime(discovered_at) < datetime(?, '+1 month', '-8 hours')
            ORDER BY id LIMIT 201`
        ).bind(after, first, first).all<{ id: string }>();
        const items = result.results.slice(0, 200);
        return json({ items, next: result.results.length > 200 ? items[items.length - 1].id : null });
      }
      const ids = [...new Set(url.searchParams.getAll("source_id"))];
      if (ids.length > 50 || ids.some(id => !isSourceId(id)))
        return json({ error: "invalid_source" }, 400);
      const filter = ids.length ? `AND source_id IN (${ids.map(() => "?").join(",")})` : "";
      const result = await env.DB.prepare(
        `SELECT id, title, summary, url, source_id, language, published_at FROM articles
          WHERE published = 1 ${filter} ORDER BY published_at DESC LIMIT ?`
      ).bind(...ids, readLimit(url, 20)).all();
      return json({ items: result.results });
    }

    // Promote previously collected, quality-checked staging articles without exposing
    // a public write route. This is idempotent and uses the same server-side ingest token.
    if (url.pathname === "/api/v1/internal/publish-eligible" && request.method === "POST") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      if (!env.INGEST_TOKEN || env.INGEST_TOKEN.length < 24) return json({ error: "publish_disabled" }, 503);
      if (!(await isAuthorizedIngest(request, env))) return json({ error: "unauthorized" }, 401);
      const result = await env.DB.prepare(`
        UPDATE articles
        SET published = 1
        WHERE published = 0
          AND trim(title) <> ''
          AND length(title) <= 500
          AND length(url) <= 2048
          AND (url LIKE 'https://%' OR url LIKE 'http://%')
          AND datetime(published_at) IS NOT NULL
          AND language IN ('zh', 'en')
          AND (summary IS NULL OR length(summary) <= 1200)
          AND EXISTS (
            SELECT 1 FROM sources
            WHERE sources.id = articles.source_id AND sources.enabled = 1
          )
      `).run();
      return json({ ok: true, published: result.meta.changes, rule: "auto-publish-eligible-v1" });
    }

    // Dedicated machine-to-machine endpoint: never accessible without a server-side secret.
    if (url.pathname === "/api/v1/internal/ingest" && request.method === "POST") {
      if (!env.DB) return json({ error: "staging_database_not_configured" }, 503);
      if (!env.INGEST_TOKEN || env.INGEST_TOKEN.length < 24) return json({ error: "ingest_disabled" }, 503);
      if (!(await isAuthorizedIngest(request, env))) return json({ error: "unauthorized" }, 401);
      if (!(request.headers.get("content-type") || "").toLowerCase().startsWith("application/json"))
        return json({ error: "expected_json" }, 415);
      const declaredLength = Number(request.headers.get("content-length"));
      if (Number.isFinite(declaredLength) && declaredLength > 250000)
        return json({ error: "payload_too_large" }, 413);
      const body = await request.text();
      if (body.length > 250000) return json({ error: "payload_too_large" }, 413);
      let input: unknown;
      try { input = JSON.parse(body); } catch { return json({ error: "invalid_json" }, 400); }
      if (!input || typeof input !== "object") return json({ error: "invalid_payload" }, 400);
      const obj = input as { sources?: unknown; articles?: unknown };
      if (!Array.isArray(obj.sources) || !Array.isArray(obj.articles)
          || obj.sources.length > 25 || obj.articles.length > 100)
        return json({ error: "invalid_payload_limits" }, 400);
      const sources = obj.sources as Source[];
      const articles = obj.articles as Article[];
      const sourceIds = new Set<string>();
      for (const s of sources) {
        if (!s || !text(s.id, 100) || !/^[a-z0-9-]+$/.test(s.id)
            || !text(s.name, 200) || !validUrl(s.feed_url)
            || !["zh", "en"].includes(s.language) || sourceIds.has(s.id))
          return json({ error: "invalid_source" }, 400);
        sourceIds.add(s.id);
      }
      for (const a of articles) {
        if (!a || !sourceIds.has(a.source_id) || !text(a.title, 500) || !a.title.trim()
            || typeof a.summary !== "string" || a.summary.length > 1200
            || !validUrl(a.url) || !["zh", "en"].includes(a.language)
            || !text(a.published_at, 40) || !Number.isFinite(Date.parse(a.published_at)))
          return json({ error: "invalid_article" }, 400);
      }
      // Insert sources first for FK integrity.
      for (const s of sources) {
        await env.DB.prepare(
          "INSERT OR IGNORE INTO sources (id, name, url, type, language, enabled) VALUES (?, ?, ?, 'rss', ?, 1)"
        ).bind(s.id, s.name, s.feed_url, s.language).run();
      }
      let inserted = 0;
      let published = 0;
      for (const a of articles) {
        const id = await stableId(a.url);
        const result = await env.DB.prepare(
          "INSERT OR IGNORE INTO articles (id, source_id, title, summary, url, language, published_at, published) VALUES (?, ?, ?, ?, ?, ?, ?, 1)"
        ).bind(id, a.source_id, a.title, a.summary, a.url, a.language, a.published_at).run();
        if (result.meta.changes) {
          inserted++;
          published++;
          continue;
        }
        // A URL already present from an earlier pre-auto-publish run is promoted
        // only after the incoming item passes the same validation above.
        const promoted = await env.DB.prepare(
          "UPDATE articles SET title = ?, summary = ?, source_id = ?, language = ?, published_at = ?, published = 1 WHERE url = ? AND published = 0"
        ).bind(a.title, a.summary, a.source_id, a.language, a.published_at, a.url).run();
        if (promoted.meta.changes) published++;
      }
      return json({ ok: true, received: articles.length, inserted, published, autoPublished: true });
    }

    if (request.method !== "GET" && request.method !== "HEAD")
      return json({ error: "write_methods_disabled_until_auth_implemented" }, 403);
    return json({ error: "not_found" }, 404);
  },
  /** Daily at 00:00 UTC (08:00 Asia/Shanghai): collect leaderboards, triage with AI, dedupe, append to Knowledge Graph. */
  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(runGithubMonitor(env, { trigger: 'cron' }).catch(() => undefined));
  },
} satisfies ExportedHandler<Env>;
