import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../src/index.ts';
import { attributeKey } from '../src/knowledge-graph.ts';

const SECRET = 'test-knowledge-admin-password-at-least-32-chars';
const entry = (id, name, category, attributes) => ({
  id, name, category, appeared_on: '2026-12-26', summary: `${name} summary`, importance: 50,
  created_at: '2026-12-26T00:00:00.000Z', updated_at: '2026-12-26T00:00:00.000Z', attributes,
});

function fakeReadDb() {
  const calls = [];
  return {
    calls,
    prepare(sql) {
      calls.push(sql);
      return {
        async all() {
          if (sql.includes('FROM kg_entries ORDER BY')) return { results: [
            entry('a', 'GPT-5', 'product', []), entry('b', 'o1', 'product', []),
            entry('c', 'AI Agent', 'concept', []), entry('d', 'MCP', 'technology', []),
          ] };
          if (sql.includes('FROM kg_attributes ORDER BY name')) return { results: [
            { id: 'a1', name: 'OpenAI', name_key: 'openai' }, { id: 'a2', name: 'Reasoning', name_key: 'reasoning' },
          ] };
          if (sql.includes('FROM kg_entry_attributes')) return { results: [
            { entry_id: 'a', attribute_id: 'a1' }, { entry_id: 'a', attribute_id: 'a2' },
            { entry_id: 'b', attribute_id: 'a1' }, { entry_id: 'b', attribute_id: 'a2' },
            { entry_id: 'c', attribute_id: 'a1' },
          ] };
          if (sql.includes('GROUP BY a.id')) return { results: [
            { id: 'a1', name: 'OpenAI', key: 'openai', count: 3 }, { id: 'a2', name: 'Reasoning', key: 'reasoning', count: 2 },
          ] };
          throw new Error('Unexpected SQL in read fake: ' + sql);
        },
      };
    },
  };
}

function loginRequest(password = SECRET) {
  return new Request('https://worker.example/api/v1/kg/login', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }),
  });
}
function cookieFrom(response) {
  return response.headers.get('set-cookie').split(';')[0];
}

test('knowledge graph attribute keys are normalized and case-insensitive', () => {
  assert.equal(attributeKey('  ＯｐｅｎＡＩ  '), 'openai');
  assert.equal(attributeKey('  Large   Model\tTooling '), 'large model tooling');
});

test('public KG reads are shaped and can filter by category and multiple attributes with AND', async () => {
  const DB = fakeReadDb();
  const response = await worker.fetch(new Request('https://worker.example/api/v1/kg/entries?category=product&attribute=OpenAI&attribute=reasoning'), { DB });
  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.deepEqual(payload.items.map(item => item.name), ['GPT-5', 'o1']);
  assert.deepEqual(payload.items[0].attributes, ['OpenAI', 'Reasoning']);
  assert.equal(payload.items[0].importance, 50);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const invalid = await worker.fetch(new Request('https://worker.example/api/v1/kg/entries?category=invalid'), { DB });
  assert.equal(invalid.status, 400);
});

test('public attribute vocabulary includes usage counts', async () => {
  const response = await worker.fetch(new Request('https://worker.example/api/v1/kg/attributes'), { DB: fakeReadDb() });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { items: [
    { id: 'a1', name: 'OpenAI', key: 'openai', count: 3 }, { id: 'a2', name: 'Reasoning', key: 'reasoning', count: 2 },
  ] });
});

test('KG login sets an HttpOnly secure session and rejects wrong passwords', async () => {
  const env = { DB: fakeReadDb(), KNOWLEDGE_PASSWORD: SECRET };
  const wrong = await worker.fetch(loginRequest('incorrect'), env);
  assert.equal(wrong.status, 401);
  assert.equal(wrong.headers.get('set-cookie'), null);
  const ok = await worker.fetch(loginRequest(), env);
  assert.equal(ok.status, 200);
  const cookie = ok.headers.get('set-cookie');
  assert.match(cookie, /^__Host-radar-kg=\d{10}\.[a-f0-9]{64};/);
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /Secure/);
  assert.match(cookie, /SameSite=Strict/);
  const session = await worker.fetch(new Request('https://worker.example/api/v1/kg/session', { headers: { cookie: cookieFrom(ok) } }), env);
  assert.deepEqual(await session.json(), { authenticated: true, enabled: true });
});

test('anonymous and invalid KG writes are rejected before touching D1', async () => {
  const DB = { prepare() { throw new Error('D1 must not be touched'); } };
  const env = { DB, KNOWLEDGE_PASSWORD: SECRET };
  const payload = { name: 'New concept', category: 'concept', appeared_on: '2026-12-26', summary: 'Summary', attributes: [] };
  const anon = await worker.fetch(new Request('https://worker.example/api/v1/kg/entries', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
  }), env);
  assert.equal(anon.status, 401);
  const cookie = cookieFrom(await worker.fetch(loginRequest(), env));
  for (const [change, error] of [
    [{ appeared_on: '2026-02-30' }, 'invalid_appeared_on'],
    [{ category: 'other' }, 'invalid_category'],
    [{ attributes: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm'] }, 'too_many_attributes'],
    [{ importance: 0 }, 'invalid_importance'],
    [{ importance: 101 }, 'invalid_importance'],
    [{ importance: 74.5 }, 'invalid_importance'],
    [{ importance: '80' }, 'invalid_importance'],
  ]) {
    const response = await worker.fetch(new Request('https://worker.example/api/v1/kg/entries', {
      method: 'POST', headers: { 'content-type': 'application/json', cookie }, body: JSON.stringify({ ...payload, ...change }),
    }), env);
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error });
  }
  const noDb = await worker.fetch(new Request('https://worker.example/api/v1/kg/entries'), {});
  assert.equal(noDb.status, 503);
});
