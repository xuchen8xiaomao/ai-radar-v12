import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../src/index.ts';

const SECRET = 'test-knowledge-admin-password-at-least-32-chars';
const untouchedDb = { prepare() { throw new Error('D1 must not be touched for unauthorized or invalid requests'); } };

async function login(password = SECRET) {
  const response = await worker.fetch(new Request('https://worker.example/api/v1/kg/login', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }),
  }), { KNOWLEDGE_PASSWORD: SECRET });
  assert.equal(response.status, 200);
  return response.headers.get('set-cookie').split(';')[0];
}

test('every research route is private: anonymous reads and writes fail before D1 or AI is touched', async () => {
  for (const [method, path] of [
    ['GET', '/api/v1/research/capabilities'],
    ['GET', '/api/v1/research/sessions'], ['POST', '/api/v1/research/sessions'],
    ['GET', '/api/v1/research/sessions/00000000-0000-4000-8000-000000000000'],
    ['DELETE', '/api/v1/research/sessions/00000000-0000-4000-8000-000000000000'],
    ['POST', '/api/v1/research/sessions/00000000-0000-4000-8000-000000000000/messages'],
    ['POST', '/api/v1/research/sessions/00000000-0000-4000-8000-000000000000/sources'],
    ['POST', '/api/v1/research/sessions/00000000-0000-4000-8000-000000000000/reports'],
    ['GET', '/api/v1/research/reports'], ['GET', '/api/v1/research/reports/00000000-0000-4000-8000-000000000000'],
    ['POST', '/api/v1/research/reports/00000000-0000-4000-8000-000000000000/archive'],
    ['DELETE', '/api/v1/research/reports/00000000-0000-4000-8000-000000000000'],
  ]) {
    const response = await worker.fetch(new Request('https://worker.example' + path, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' ? '{}' : undefined }), { DB: untouchedDb, KNOWLEDGE_PASSWORD: SECRET, AI_API_KEY: 'must-not-be-used' });
    assert.equal(response.status, 401, `${method} ${path}`);
    assert.deepEqual(await response.json(), { error: 'unauthorized' });
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  const wrong = await worker.fetch(new Request('https://worker.example/api/v1/kg/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'incorrect-password' }) }), { KNOWLEDGE_PASSWORD: SECRET });
  assert.equal(wrong.status, 401);
});

test('authenticated research requests without D1 report a configuration error instead of falling through', async () => {
  const cookie = await login();
  const response = await worker.fetch(new Request('https://worker.example/api/v1/research/reports', { headers: { cookie } }), { KNOWLEDGE_PASSWORD: SECRET });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: 'research_not_configured' });
  const unavailable = await worker.fetch(new Request('https://worker.example/api/v1/research/reports'), {});
  assert.equal(unavailable.status, 503);
  assert.deepEqual(await unavailable.json(), { error: 'admin_unavailable' });
});

test('invalid kinds, malformed ids and unsupported methods are rejected before any database access', async () => {
  const cookie = await login();
  const env = { DB: untouchedDb, KNOWLEDGE_PASSWORD: SECRET, AI_API_KEY: 'must-not-be-used' };
  const request = (path, init = {}) => worker.fetch(new Request('https://worker.example' + path, { ...init, headers: { cookie, 'content-type': 'application/json', ...(init.headers ?? {}) } }), env);
  const badKind = await request('/api/v1/research/sessions?kind=company');
  assert.equal(badKind.status, 400);
  assert.deepEqual(await badKind.json(), { error: 'invalid_kind' });
  const badId = await request('/api/v1/research/sessions/not-a-uuid');
  assert.equal(badId.status, 404);
  assert.deepEqual(await badId.json(), { error: 'session_not_found' });
  const badReportId = await request('/api/v1/research/reports/not-a-uuid');
  assert.equal(badReportId.status, 404);
  const invalidCreate = await request('/api/v1/research/sessions', { method: 'POST', body: JSON.stringify({ kind: 'other', title: 'x' }) });
  assert.equal(invalidCreate.status, 400);
  assert.deepEqual(await invalidCreate.json(), { error: 'invalid_kind' });
  const missingTitle = await request('/api/v1/research/sessions', { method: 'POST', body: JSON.stringify({ kind: 'product' }) });
  assert.equal(missingTitle.status, 400);
  assert.deepEqual(await missingTitle.json(), { error: 'invalid_title' });
  const tooLong = await request('/api/v1/research/sessions', { method: 'POST', body: JSON.stringify({ kind: 'product', title: 'x'.repeat(121) }) });
  assert.equal(tooLong.status, 400);
  assert.deepEqual(await tooLong.json(), { error: 'invalid_title' });
  const privateUrl = await request('/api/v1/research/sessions', { method: 'POST', body: JSON.stringify({ kind: 'technology', url: 'http://127.0.0.1:8787/api' }) });
  assert.equal(privateUrl.status, 400);
  assert.deepEqual(await privateUrl.json(), { error: 'blocked_url' });
  const missingContentType = await worker.fetch(new Request('https://worker.example/api/v1/research/sessions', { method: 'POST', headers: { cookie }, body: '{}' }), env);
  assert.equal(missingContentType.status, 415);
  const method = await request('/api/v1/research/sessions', { method: 'PUT', body: '{}' });
  assert.equal(method.status, 405);
  const unknown = await request('/api/v1/research/unknown');
  assert.equal(unknown.status, 404);
  const malformedJson = await request('/api/v1/research/sessions', { method: 'POST', body: '{bad' });
  assert.equal(malformedJson.status, 400);
  assert.deepEqual(await malformedJson.json(), { error: 'invalid_json' });
});

test('embedded topic documents accept the shared admin password and keep their own session cookie', async () => {
  const emptyDb = { prepare() { return { bind() { return { async all() { return { results: [] }; } }; } }; } };
  const loginResponse = await worker.fetch(new Request('https://worker.example/api/v1/topic-documents/login', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: SECRET }),
  }), { KNOWLEDGE_PASSWORD: SECRET, DB: emptyDb });
  assert.equal(loginResponse.status, 200);
  const docsCookie = loginResponse.headers.get('set-cookie').split(';')[0];
  assert.match(docsCookie, /^__Host-radar-docs=/);
  const list = await worker.fetch(new Request('https://worker.example/api/v1/topic-documents?topic=world-model', { headers: { cookie: docsCookie } }), { KNOWLEDGE_PASSWORD: SECRET, DB: emptyDb });
  assert.equal(list.status, 200);
  assert.deepEqual(await list.json(), { items: [], has_more: false });
  const kgCookieOnly = await login();
  const rejected = await worker.fetch(new Request('https://worker.example/api/v1/topic-documents?topic=world-model', { headers: { cookie: kgCookieOnly } }), { KNOWLEDGE_PASSWORD: SECRET, DB: emptyDb });
  assert.equal(rejected.status, 401);
});
