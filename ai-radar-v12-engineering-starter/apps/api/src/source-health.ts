export const isSourceId = (value: unknown): value is string =>
  typeof value === "string" && /^[a-z0-9-]{1,100}$/.test(value);

export function listSources(db: D1Database) {
  return db.prepare(`
    SELECT s.id, s.name, s.type, s.language, s.enabled, s.verification_note,
           c.checked_at AS last_checked_at, c.status AS last_status,
           c.article_count AS last_article_count, c.error_code AS last_error_code,
           (SELECT MAX(checked_at) FROM source_checks
             WHERE source_id = s.id AND status = 'success') AS last_success_at
      FROM sources s
      LEFT JOIN source_checks c ON c.source_id = s.id AND c.run_id = (
        SELECT run_id FROM source_checks WHERE source_id = s.id
         ORDER BY checked_at DESC, run_id DESC LIMIT 1
      )
      ORDER BY s.name, s.id
  `).all();
}

export function sourceHistory(db: D1Database, id: string, limit: number, offset: number) {
  return db.prepare(`
    SELECT run_id, checked_at, status, article_count, error_code
      FROM source_checks WHERE source_id = ?
      ORDER BY checked_at DESC, run_id DESC LIMIT ? OFFSET ?
  `).bind(id, limit, offset).all();
}

type ReportSource = {
  id: string; name: string; feed_url: string; language: string;
  enabled: boolean; verification_note: string | null;
};
type Check = {
  source_id: string; checked_at: string; status: "success" | "failure";
  article_count: number; error_code: string | null;
};

export async function recordSourceChecks(
  db: D1Database, input: unknown, validUrl: (value: unknown) => boolean,
): Promise<boolean> {
  if (!input || typeof input !== "object") return false;
  const { run_id, sources, checks } = input as {
    run_id?: unknown; sources?: ReportSource[]; checks?: Check[];
  };
  if (typeof run_id !== "string" || !/^[a-f0-9]{32}$/.test(run_id)
      || !Array.isArray(sources) || !sources.length || sources.length > 25
      || !Array.isArray(checks) || checks.length > sources.length) return false;
  const ids = new Set<string>();
  const pending = new Set<string>();
  for (const s of sources) {
    if (!s || !isSourceId(s.id) || ids.has(s.id) || typeof s.name !== "string"
        || !s.name.trim() || s.name.length > 200 || !validUrl(s.feed_url)
        || !["en", "zh"].includes(s.language) || typeof s.enabled !== "boolean"
        || (s.enabled ? s.verification_note !== null :
          typeof s.verification_note !== "string" || !s.verification_note.trim() || s.verification_note.length > 500))
      return false;
    ids.add(s.id);
    if (s.enabled) pending.add(s.id);
  }
  for (const c of checks) {
    if (!c || !pending.delete(c.source_id) || typeof c.checked_at !== "string"
        || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(c.checked_at)
        || !Number.isFinite(Date.parse(c.checked_at))
        || !Number.isInteger(c.article_count) || c.article_count < 0 || c.article_count > 100)
      return false;
    if (c.status === "success" ? c.article_count === 0 || c.error_code !== null :
      c.status !== "failure" || c.article_count !== 0 ||
      !["empty_feed", "invalid_feed", "fetch_failed"].includes(c.error_code ?? "")) return false;
  }
  if (pending.size) return false;

  await db.batch([
    ...sources.map(s => db.prepare(`
      INSERT INTO sources (id, name, url, type, language, enabled, verification_note)
      VALUES (?, ?, ?, 'rss', ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        enabled = CASE
          WHEN excluded.verification_note IS NOT NULL THEN 0
          WHEN sources.verification_note IS NOT NULL THEN 1
          ELSE sources.enabled END,
        url = CASE WHEN sources.verification_note IS NOT NULL THEN excluded.url ELSE sources.url END,
        verification_note = excluded.verification_note
    `).bind(s.id, s.name, s.feed_url, s.language, Number(s.enabled), s.verification_note)),
    ...checks.map(c => db.prepare(`
      INSERT INTO source_checks (source_id, run_id, checked_at, status, article_count, error_code)
      VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(source_id, run_id) DO NOTHING
    `).bind(c.source_id, run_id, c.checked_at, c.status, c.article_count, c.error_code)),
  ]);
  return true;
}
