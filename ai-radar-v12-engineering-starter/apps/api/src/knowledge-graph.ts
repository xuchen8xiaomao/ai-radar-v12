import {
  DEFAULT_SKILL_ID, aiProviderInfo, generateKeywordProfile, isCanonicalDisplayName, normalizeDisplayName, parseGuidance, validateSkillInput,
  type KnowledgeAiConfig, type KnowledgeSkill,
} from './knowledge-ai.ts';
import {
  parseThemeIds, sortThemeIds, suggestThemes,
  type KnowledgeThemeDimensionId, type KnowledgeThemeId,
} from './knowledge-themes.ts';

export const KG_CATEGORIES = ['concept', 'technology', 'product'] as const;
export type KnowledgeCategory = (typeof KG_CATEGORIES)[number];

type EntryRow = {
  id: string; name: string; category: KnowledgeCategory; appeared_on: string; summary: string; importance: number;
  created_at: string; updated_at: string;
};
type AttributeRow = { id: string; name: string; name_key: string };
type LinkRow = { entry_id: string; attribute_id: string };
type ThemeLinkRow = { entry_id: string; theme_id: KnowledgeThemeId };
export type KnowledgeEntry = EntryRow & { attributes: string[]; themes: KnowledgeThemeId[] };
export type KnowledgeAttribute = { id: string; name: string; key: string; count: number };
export type KnowledgeTheme = {
  id: KnowledgeThemeId; name: string; en: string; description: string;
  dimension: KnowledgeThemeDimensionId; position: number; count: number;
};

type NormalizedEntry = {
  name: string; category: KnowledgeCategory; appeared_on: string; summary: string; importance: number;
  attributes: { id: string; name: string; key: string }[];
};
type ParsedEntry = { ok: true; value: NormalizedEntry } | { ok: false; error: string };

const COOKIE_NAME = '__Host-radar-kg';
const COOKIE_PREFIX = 'kg-admin:';
const MAX_BODY = 32 * 1024;
const MAX_ATTRIBUTES = 12;

const json = (value: unknown, status = 200, cookie?: string) => {
  const headers = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  if (cookie) headers.set('set-cookie', cookie);
  return new Response(JSON.stringify(value), { status, headers });
};

function normalizeSpace(value: string) {
  return value.normalize('NFKC').trim().replace(/\s+/g, ' ');
}

export function attributeKey(value: string) {
  return normalizeSpace(value).toLowerCase();
}

export async function attributeId(key: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  return 'attr-' + Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('').slice(0, 24);
}

function validCalendarDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

async function parseEntry(input: unknown): Promise<ParsedEntry> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, error: 'invalid_entry' };
  const data = input as Record<string, unknown>;
  if (typeof data.name !== 'string') return { ok: false, error: 'invalid_name' };
  const name = normalizeDisplayName(data.name);
  if (!isCanonicalDisplayName(name)) return { ok: false, error: 'invalid_name' };
  if (typeof data.category !== 'string' || !(KG_CATEGORIES as readonly string[]).includes(data.category))
    return { ok: false, error: 'invalid_category' };
  if (typeof data.appeared_on !== 'string' || !validCalendarDate(data.appeared_on))
    return { ok: false, error: 'invalid_appeared_on' };
  if (typeof data.summary !== 'string') return { ok: false, error: 'invalid_summary' };
  const summary = data.summary.replace(/\r\n?/g, '\n').trim();
  if (!summary || summary.length > 2000) return { ok: false, error: 'invalid_summary' };
  // 1 = subtle, 50 = regular baseline (also the legacy/default value), 100 = largest timeline emphasis.
  const importance = data.importance === undefined ? 50 : data.importance;
  if (typeof importance !== 'number' || !Number.isInteger(importance) || importance < 1 || importance > 100)
    return { ok: false, error: 'invalid_importance' };
  if (data.attributes !== undefined && !Array.isArray(data.attributes)) return { ok: false, error: 'invalid_attributes' };
  const rawAttributes = (data.attributes as unknown[] | undefined) ?? [];
  if (rawAttributes.length > MAX_ATTRIBUTES * 2) return { ok: false, error: 'too_many_attributes' };
  const seen = new Set<string>();
  const attributes: NormalizedEntry['attributes'] = [];
  for (const raw of rawAttributes) {
    if (typeof raw !== 'string') return { ok: false, error: 'invalid_attributes' };
    const display = normalizeSpace(raw);
    if (!display || display.length > 40) return { ok: false, error: 'invalid_attributes' };
    const key = display.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (attributes.length >= MAX_ATTRIBUTES) return { ok: false, error: 'too_many_attributes' };
    attributes.push({ id: await attributeId(key), name: display, key });
  }
  return { ok: true, value: { name, category: data.category as KnowledgeCategory, appeared_on: data.appeared_on, summary, importance, attributes } };
}

async function readJson(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BODY) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    const parsed = JSON.parse(text + decoder.decode());
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : null;
  } catch { return null; } finally { reader.releaseLock(); }
}

async function readEntries(db: D1Database): Promise<KnowledgeEntry[]> {
  const [entries, attributes, links, themeLinks] = await Promise.all([
    db.prepare('SELECT id, name, category, appeared_on, summary, importance, created_at, updated_at FROM kg_entries ORDER BY appeared_on ASC, created_at ASC, id ASC').all<EntryRow>(),
    db.prepare('SELECT id, name, name_key FROM kg_attributes ORDER BY name COLLATE NOCASE ASC').all<AttributeRow>(),
    db.prepare('SELECT entry_id, attribute_id FROM kg_entry_attributes').all<LinkRow>(),
    db.prepare('SELECT et.entry_id, et.theme_id FROM kg_entry_themes et JOIN kg_themes t ON t.id = et.theme_id ORDER BY t.position ASC').all<ThemeLinkRow>(),
  ]);
  const names = new Map(attributes.results.map(row => [row.id, row.name]));
  const byEntry = new Map<string, string[]>();
  for (const link of links.results) {
    const name = names.get(link.attribute_id);
    if (!name) continue;
    const list = byEntry.get(link.entry_id);
    if (list) list.push(name); else byEntry.set(link.entry_id, [name]);
  }
  const themesByEntry = new Map<string, KnowledgeThemeId[]>();
  for (const link of themeLinks.results) {
    const list = themesByEntry.get(link.entry_id);
    if (list) list.push(link.theme_id); else themesByEntry.set(link.entry_id, [link.theme_id]);
  }
  return entries.results.map(row => ({
    ...row,
    attributes: (byEntry.get(row.id) ?? []).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
    themes: sortThemeIds(themesByEntry.get(row.id) ?? []),
  }));
}

async function readEntry(db: D1Database, id: string): Promise<KnowledgeEntry | null> {
  const row = await db.prepare('SELECT id, name, category, appeared_on, summary, importance, created_at, updated_at FROM kg_entries WHERE id = ?').bind(id).first<EntryRow>();
  if (!row) return null;
  const [links, themes] = await Promise.all([
    db.prepare(`
      SELECT a.name FROM kg_entry_attributes ea
      JOIN kg_attributes a ON a.id = ea.attribute_id
      WHERE ea.entry_id = ? ORDER BY a.name COLLATE NOCASE ASC
    `).bind(id).all<{ name: string }>(),
    db.prepare(`
      SELECT t.id FROM kg_entry_themes et
      JOIN kg_themes t ON t.id = et.theme_id
      WHERE et.entry_id = ? ORDER BY t.position ASC
    `).bind(id).all<{ id: KnowledgeThemeId }>(),
  ]);
  return { ...row, attributes: links.results.map(item => item.name), themes: themes.results.map(item => item.id) };
}

async function listThemes(db: D1Database): Promise<KnowledgeTheme[]> {
  const result = await db.prepare(`
    SELECT t.id, t.name, t.en, t.description, t.dimension, t.position, COUNT(et.entry_id) AS count
    FROM kg_themes t LEFT JOIN kg_entry_themes et ON et.theme_id = t.id
    GROUP BY t.id, t.name, t.en, t.description, t.dimension, t.position
    ORDER BY t.position ASC
  `).all<KnowledgeTheme>();
  return result.results.map(row => ({ ...row, count: Number(row.count) }));
}

async function replaceEntryThemes(db: D1Database, entryId: string, themes: readonly KnowledgeThemeId[]) {
  return [
    db.prepare('DELETE FROM kg_entry_themes WHERE entry_id = ?').bind(entryId),
    ...themes.map(theme => db.prepare('INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES (?, ?)').bind(entryId, theme)),
  ];
}

type SkillRow = { id: string; name: string; description: string; instructions: string; guidance_json: string; version: number; created_at: string; updated_at: string };

function toSkill(row: SkillRow): KnowledgeSkill | null {
  const guidance = parseGuidance(row.guidance_json);
  if (!guidance) return null;
  return { id: row.id, name: row.name, description: row.description, instructions: row.instructions, guidance, version: row.version, created_at: row.created_at, updated_at: row.updated_at };
}

async function listSkills(db: D1Database): Promise<KnowledgeSkill[]> {
  const rows = await db.prepare('SELECT id, name, description, instructions, guidance_json, version, created_at, updated_at FROM kg_skills ORDER BY id ASC').all<SkillRow>();
  return rows.results.map(toSkill).filter((skill): skill is KnowledgeSkill => Boolean(skill));
}

async function readSkill(db: D1Database, id: string): Promise<KnowledgeSkill | null> {
  const row = await db.prepare('SELECT id, name, description, instructions, guidance_json, version, created_at, updated_at FROM kg_skills WHERE id = ?').bind(id).first<SkillRow>();
  return row ? toSkill(row) : null;
}

async function updateSkill(db: D1Database, id: string, value: Pick<KnowledgeSkill, 'name' | 'description' | 'instructions' | 'guidance'>): Promise<KnowledgeSkill | null> {
  if (!await readSkill(db, id)) return null;
  await db.prepare('UPDATE kg_skills SET name = ?, description = ?, instructions = ?, guidance_json = ?, version = version + 1, updated_at = ? WHERE id = ?')
    .bind(value.name, value.description, value.instructions, JSON.stringify(value.guidance), new Date().toISOString(), id).run();
  return readSkill(db, id);
}

async function listAttributes(db: D1Database): Promise<KnowledgeAttribute[]> {
  const result = await db.prepare(`
    SELECT a.id, a.name, a.name_key AS key, COUNT(ea.entry_id) AS count
    FROM kg_attributes a
    JOIN kg_entry_attributes ea ON ea.attribute_id = a.id
    GROUP BY a.id, a.name, a.name_key
    HAVING COUNT(ea.entry_id) > 0
    ORDER BY count DESC, a.name COLLATE NOCASE ASC
  `).all<KnowledgeAttribute>();
  return result.results;
}

/** English head of a display name: "Ontology本体" → "ontology", "AI Agent智能体" → "ai agent". */
function englishNameHead(name: string) {
  return normalizeDisplayName(name).split(/[\u3400-\u9fff]/u)[0].trim().toLowerCase();
}

export async function nameTaken(db: D1Database, name: string, exceptId?: string) {
  // Exact-name conflicts plus alias conflicts: typing "Ontology" or "Ontology 本体" must not create a second
  // row alongside the canonical "Ontology本体". Compare the English head for this.
  const rows = await db.prepare('SELECT id, name FROM kg_entries').all<{ id: string; name: string }>();
  const wanted = normalizeDisplayName(name).toLowerCase(); const head = englishNameHead(name);
  return rows.results.some(row => row.id !== exceptId && (row.name.toLowerCase() === wanted || (Boolean(head) && englishNameHead(row.name) === head)));
}

async function signed(secret: string, expiry: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const value = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(COOKIE_PREFIX + expiry));
  return Array.from(new Uint8Array(value), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function isAdmin(request: Request, secret: string | undefined, matches: (a: string, b: string) => Promise<boolean>) {
  if (!secret || secret.length < 32) return false;
  const now = Math.floor(Date.now() / 1000);
  const cookie = (request.headers.get('cookie') ?? '').split(';').map(part => part.trim())
    .find(part => part.startsWith(COOKIE_NAME + '='));
  const token = cookie?.slice(COOKIE_NAME.length + 1);
  const session = token?.match(/^(\d{10})\.([a-f0-9]{64})$/);
  if (!session || Number(session[1]) <= now) return false;
  return matches(session[2], await signed(secret, session[1]));
}

const unauthorized = () => json({ error: 'unauthorized' }, 401);

function attributeStatements(db: D1Database, value: NormalizedEntry, now: string) {
  return value.attributes.map(attribute => db.prepare(
    'INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES (?, ?, ?, ?)'
  ).bind(attribute.id, attribute.name, attribute.key, now));
}

const cleanupOrphans = (db: D1Database) => db.prepare(
  'DELETE FROM kg_attributes WHERE NOT EXISTS (SELECT 1 FROM kg_entry_attributes ea WHERE ea.attribute_id = kg_attributes.id)'
);

export async function serveKnowledgeGraph(
  request: Request,
  url: URL,
  db: D1Database | undefined,
  secret: string | undefined,
  matches: (a: string, b: string) => Promise<boolean>,
  aiConfig?: KnowledgeAiConfig,
) {
  const base = '/api/v1/kg';
  const path = url.pathname;

  if (request.method === 'POST' && path === base + '/login') {
    if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'expected_json' }, 415);
    const data = await input1024(request);
    if (typeof data?.password !== 'string' || !(await matches(data.password, secret))) return unauthorized();
    const expiry = String(Math.floor(Date.now() / 1000) + 28800);
    const proof = await signed(secret, expiry);
    return json({ ok: true }, 200, `${COOKIE_NAME}=${expiry}.${proof}; Path=/; Max-Age=28800; HttpOnly; Secure; SameSite=Strict`);
  }
  if (request.method === 'POST' && path === base + '/logout')
    return json({ ok: true }, 200, `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`);
  if (request.method === 'GET' && path === base + '/session')
    return json({ authenticated: await isAdmin(request, secret, matches), enabled: Boolean(secret && secret.length >= 32) });

  if (!db) return json({ error: 'knowledge_graph_not_configured' }, 503);

  if (path === base + '/entries' && request.method === 'GET') {
    let items = await readEntries(db);
    const category = url.searchParams.get('category');
    if (category) {
      if (!(KG_CATEGORIES as readonly string[]).includes(category)) return json({ error: 'invalid_category' }, 400);
      items = items.filter(item => item.category === category);
    }
    const wanted = [...new Set(url.searchParams.getAll('attribute').map(attributeKey).filter(Boolean))];
    if (wanted.length) items = items.filter(item => {
      const keys = new Set(item.attributes.map(attributeKey));
      return wanted.every(key => keys.has(key));
    });
    const themeParams = url.searchParams.getAll('theme');
    if (themeParams.length) {
      const wantedThemes = parseThemeIds(themeParams);
      if (!wantedThemes) return json({ error: 'invalid_theme' }, 400);
      // Repeating ?theme= is a union (OR): useful for “知识 or 技能”. A single theme is an exact membership filter.
      items = items.filter(item => wantedThemes.some(theme => item.themes.includes(theme)));
    }
    const q = normalizeSpace(url.searchParams.get('q') ?? '').toLowerCase();
    if (q) items = items.filter(item => `${item.name} ${item.summary} ${item.attributes.join(' ')}`.toLowerCase().includes(q));
    return json({ items });
  }

  if (path === base + '/themes' && request.method === 'GET')
    return json({ items: await listThemes(db) });

  if (path === base + '/attributes' && request.method === 'GET')
    return json({ items: await listAttributes(db) });

  // ── Structured AI generation skills ────────────────────────────────────────
  if (path === base + '/skills' && request.method === 'GET') {
    if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
    if (!(await isAdmin(request, secret, matches))) return unauthorized();
    return json({ items: await listSkills(db), provider: aiProviderInfo(aiConfig) });
  }

  const skillMatch = new RegExp('^' + base + '/skills/([a-z0-9-]{1,80})$').exec(path);
  if (skillMatch) {
    const id = skillMatch[1];
    if (request.method === 'GET') {
      if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
      if (!(await isAdmin(request, secret, matches))) return unauthorized();
      const item = await readSkill(db, id);
      return item ? json({ item, provider: aiProviderInfo(aiConfig) }) : json({ error: 'skill_not_found' }, 404);
    }
    if (request.method === 'PUT') {
      if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
      if (!(await isAdmin(request, secret, matches))) return unauthorized();
      if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'expected_json' }, 415);
      const raw = await readJson(request);
      if (!raw) return json({ error: 'invalid_json' }, 400);
      const parsed = validateSkillInput(raw);
      if (!parsed.ok) return json({ error: parsed.error }, 400);
      const item = await updateSkill(db, id, parsed.value);
      return item ? json({ item, provider: aiProviderInfo(aiConfig) }) : json({ error: 'skill_not_found' }, 404);
    }
  }

  if (path === base + '/generate' && request.method === 'POST') {
    if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
    if (!(await isAdmin(request, secret, matches))) return unauthorized();
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'expected_json' }, 415);
    const input = await input1024(request);
    if (!input) return json({ error: 'invalid_json' }, 400);
    if (typeof input.name !== 'string') return json({ error: 'invalid_name' }, 400);
    const name = normalizeDisplayName(input.name);
    if (!isCanonicalDisplayName(name)) return json({ error: 'invalid_name' }, 400);
    const skillId = input.skillId === undefined ? DEFAULT_SKILL_ID : input.skillId;
    if (typeof skillId !== 'string' || !/^[a-z0-9-]{1,80}$/.test(skillId)) return json({ error: 'invalid_skill' }, 400);
    if (await nameTaken(db, name)) return json({ error: 'name_conflict' }, 409);
    const skill = await readSkill(db, skillId);
    if (!skill) return json({ error: 'skill_not_found' }, 404);
    const availableAttributes = (await listAttributes(db)).map(item => item.name);
    const generated = await generateKeywordProfile({ config: aiConfig, skill, name, availableAttributes });
    if (!generated.ok) {
      const status = generated.error === 'ai_not_configured' || generated.error === 'ai_demo_unavailable' ? 503 : generated.error === 'ai_timeout' ? 504 : 502;
      return json({ error: generated.error }, status);
    }
    // Generation only returns an editable draft; the user reviews it and explicitly saves through POST /entries.
    return json({
      profile: generated.profile,
      provider: generated.provider,
      skill: { id: skill.id, name: skill.name, version: skill.version },
      ...(generated.research ? { research: { queries: generated.research.queries, retrievedAt: generated.research.retrievedAt, sources: generated.research.sources.map(({ title, url, date }) => ({ title, url, date })) } } : {}),
    });
  }

  if (path === base + '/entries' && request.method === 'POST') {
    if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
    if (!(await isAdmin(request, secret, matches))) return unauthorized();
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'expected_json' }, 415);
    const raw = await readJson(request);
    if (!raw) return json({ error: 'invalid_json' }, 400);
    const parsed = await parseEntry(raw);
    if (!parsed.ok) return json({ error: parsed.error }, 400);
    const value = parsed.value;
    let explicitThemes: KnowledgeThemeId[] | null = null;
    if (raw.themes !== undefined) {
      explicitThemes = parseThemeIds(raw.themes);
      if (!explicitThemes) return json({ error: 'invalid_themes' }, 400);
    }
    if (await nameTaken(db, value.name)) return json({ error: 'name_conflict' }, 409);
    const themes = explicitThemes ?? suggestThemes({ name: value.name, category: value.category, attributes: value.attributes.map(attribute => attribute.name) });
    const now = new Date().toISOString();
    const id = crypto.randomUUID();
    await db.batch([
      ...attributeStatements(db, value, now),
      db.prepare('INSERT INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(id, value.name, value.category, value.appeared_on, value.summary, value.importance, now, now),
      ...value.attributes.map(attribute => db.prepare('INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES (?, ?)').bind(id, attribute.id)),
      ...themes.map(theme => db.prepare('INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES (?, ?)').bind(id, theme)),
    ]);
    return json({ item: await readEntry(db, id) }, 201);
  }

  const entryMatch = new RegExp('^' + base + '/entries/([a-z0-9-]{1,80})$').exec(path);
  if (entryMatch) {
    const id = entryMatch[1];
    if (request.method === 'GET') {
      const item = await readEntry(db, id);
      return item ? json({ item }) : json({ error: 'not_found' }, 404);
    }
    if (request.method === 'PUT') {
      if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
      if (!(await isAdmin(request, secret, matches))) return unauthorized();
      if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({ error: 'expected_json' }, 415);
      const raw = await readJson(request);
      if (!raw) return json({ error: 'invalid_json' }, 400);
      const parsed = await parseEntry(raw);
      if (!parsed.ok) return json({ error: parsed.error }, 400);
      let explicitThemes: KnowledgeThemeId[] | null = null;
      if (raw.themes !== undefined) {
        explicitThemes = parseThemeIds(raw.themes);
        if (!explicitThemes) return json({ error: 'invalid_themes' }, 400);
      }
      if (!await db.prepare('SELECT id FROM kg_entries WHERE id = ?').bind(id).first()) return json({ error: 'not_found' }, 404);
      const value = parsed.value;
      if (await nameTaken(db, value.name, id)) return json({ error: 'name_conflict' }, 409);
      const now = new Date().toISOString();
      await db.batch([
        ...attributeStatements(db, value, now),
        db.prepare('UPDATE kg_entries SET name = ?, category = ?, appeared_on = ?, summary = ?, importance = ?, updated_at = ? WHERE id = ?')
          .bind(value.name, value.category, value.appeared_on, value.summary, value.importance, now, id),
        db.prepare('DELETE FROM kg_entry_attributes WHERE entry_id = ?').bind(id),
        ...value.attributes.map(attribute => db.prepare('INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES (?, ?)').bind(id, attribute.id)),
        // Omitting themes preserves editorial memberships; sending an explicit list replaces the many-to-many set.
        ...(explicitThemes === null ? [] : await replaceEntryThemes(db, id, explicitThemes)),
        cleanupOrphans(db),
      ]);
      return json({ item: await readEntry(db, id) });
    }
    if (request.method === 'DELETE') {
      if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
      if (!(await isAdmin(request, secret, matches))) return unauthorized();
      if (!await db.prepare('SELECT id FROM kg_entries WHERE id = ?').bind(id).first()) return json({ error: 'not_found' }, 404);
      await db.batch([
        db.prepare('DELETE FROM kg_entry_themes WHERE entry_id = ?').bind(id),
        db.prepare('DELETE FROM kg_entry_attributes WHERE entry_id = ?').bind(id),
        db.prepare('DELETE FROM kg_entries WHERE id = ?').bind(id),
        cleanupOrphans(db),
      ]);
      return json({ ok: true, id });
    }
    return json({ error: 'method_not_allowed' }, 405);
  }

  const attrMatch = new RegExp('^' + base + '/attributes/([a-z0-9-]{1,80})$').exec(path);
  if (attrMatch && request.method === 'DELETE') {
    if (!secret || secret.length < 32) return json({ error: 'admin_unavailable' }, 503);
    if (!(await isAdmin(request, secret, matches))) return unauthorized();
    const id = attrMatch[1];
    if (!await db.prepare('SELECT id FROM kg_attributes WHERE id = ?').bind(id).first()) return json({ error: 'not_found' }, 404);
    await db.batch([
      db.prepare('DELETE FROM kg_entry_attributes WHERE attribute_id = ?').bind(id),
      db.prepare('DELETE FROM kg_attributes WHERE id = ?').bind(id),
    ]);
    return json({ ok: true, id });
  }

  return json({ error: 'not_found' }, 404);
}

async function input1024(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let size = 0;
  let text = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 1024) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    const parsed = JSON.parse(text + decoder.decode());
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : null;
  } catch { return null; } finally { reader.releaseLock(); }
}
