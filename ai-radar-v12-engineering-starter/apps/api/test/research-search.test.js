import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SEARCH_QUERY_MAX_CHARS, buildTurnSearchQuery, cleanSearchUrl, searchUrlKey, searchWeb } from '../src/research-search.ts';

const config = { apiKey: 'primary-key', searchApiKey: 'search-key', searchUrl: 'https://search.example/v1/tools/search', baseUrl: 'https://models.example/v1', model: 'test-model' };

test('search is explicit when unconfigured and never calls fetch without an endpoint or key', async () => {
  let touched = false;
  const spy = async () => { touched = true; return new Response('{}'); };
  assert.deepEqual(await searchWeb({ query: 'PostgreSQL 18', config: undefined, fetchImpl: spy }), { ok: false, error: 'search_not_configured' });
  assert.deepEqual(await searchWeb({ query: 'PostgreSQL 18', config: { apiKey: 'only-key' }, fetchImpl: spy }), { ok: false, error: 'search_not_configured' });
  assert.deepEqual(await searchWeb({ query: 'PostgreSQL 18', config: { searchUrl: 'https://search.example/v1/tools/search' }, fetchImpl: spy }), { ok: false, error: 'search_unavailable' });
  assert.equal(touched, false);
});

test('real-time search requests full page content and normalizes, sanitizes and deduplicates results', async () => {
  let captured;
  const fakeFetch = async (url, init) => {
    captured = { url, init, body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ type: 'search', results: [
      { title: '  PostgreSQL 18  Release\u0007 Notes  ', url: 'https://public.example/report/?utm_source=newsletter&id=7#section-1', date: '2025-09-25T00:00:00+08:00', site_name: ' PostgreSQL ', summary: 'Summary fallback', snippet: 'First snippet about asynchronous I/O and skip scan.', content: 'Full extracted page content line one.\r\n\r\n' + 'Detailed release notes. '.repeat(40) },
      { title: 'Duplicate tracking URL', url: 'https://www.public.example/report?id=7&utm_medium=social#dup', date: '2025-09-25', snippet: 'duplicate', content: 'duplicate page' },
      { title: 'Private target', url: 'http://127.0.0.1:8787/secret', summary: 'must be dropped', content: 'internal page' },
      { title: 'Bad scheme', url: 'javascript:alert(1)', summary: 'must be dropped' },
      { title: 'Second public result', url: 'https://docs.example/guide', date: '2026-12-01', content: '# Guide\n\nThis second page has enough readable content to be a useful source.', summary: 'Guide summary' },
      { title: 'No text', url: 'https://docs.example/empty', summary: '', snippet: '', content: '' },
    ] }), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  const result = await searchWeb({ query: '  PostgreSQL   18\u0000 新特性 ', config, count: 5, now: new Date('2026-12-27T10:00:00Z'), fetchImpl: fakeFetch });
  assert.equal(result.ok, true);
  assert.equal(result.query, 'PostgreSQL 18 新特性');
  assert.equal(result.searchedAt, '2026-12-27T10:00:00.000Z');
  assert.equal(result.hits.length, 2);
  assert.equal(captured.url, 'https://search.example/v1/tools/search');
  assert.equal(captured.init.headers.authorization, 'Bearer search-key');
  assert.equal(captured.init.method, 'POST');
  assert.deepEqual(captured.body, { query: 'PostgreSQL 18 新特性', count: 5, need_content: true });
  const [first, second] = result.hits;
  assert.equal(first.title, 'PostgreSQL 18 Release Notes');
  assert.equal(first.url, 'https://public.example/report/?id=7');
  assert.equal(first.siteName, 'PostgreSQL');
  assert.equal(first.publishedDate, '2025-09-25');
  assert.equal(first.excerpt, 'First snippet about asynchronous I/O and skip scan.');
  assert.match(first.content, /^Full extracted page content line one\.\n\nDetailed release notes/);
  assert.equal(second.url, 'https://docs.example/guide');
  assert.equal(second.siteName, 'docs.example');
  assert.equal(second.publishedDate, '2026-12-01');
  assert.equal(second.excerpt, 'Guide summary');
  assert.match(second.content, /^# Guide\n\nThis second page/);
});

test('search URL cleaning drops fragments and tracking while preserving meaningful query parameters', () => {
  assert.equal(cleanSearchUrl('https://Example.com/path/?utm_source=x&utm_campaign=y&id=7&trk=abc&fbclid=z#one'), 'https://example.com/path/?id=7');
  assert.equal(cleanSearchUrl('https://example.com/path?b=2&a=1#one'), 'https://example.com/path?b=2&a=1');
  assert.equal(cleanSearchUrl('http://localhost/private'), null);
  assert.equal(cleanSearchUrl('file:///etc/passwd'), null);
  assert.equal(cleanSearchUrl('https://user:pass@example.com/'), null);
  assert.equal(searchUrlKey('https://www.Example.com/report/?utm_source=x&id=7#a'), searchUrlKey('http://example.com/report?id=7&utm_medium=y'));
  assert.notEqual(searchUrlKey('https://example.com/report?id=7'), searchUrlKey('https://example.com/report?id=8'));
});

test('search count is bounded, query length never exceeds the gateway limit, and auth falls back to the primary AI key', async () => {
  let body; let auth;
  const fakeFetch = async (url, init) => { body = JSON.parse(init.body); auth = init.headers.authorization; return new Response(JSON.stringify({ results: [] }), { status: 200 }); };
  const result = await searchWeb({ query: 'topic ' + '很长的查询内容'.repeat(40), config: { apiKey: 'primary-key', searchUrl: 'https://search.example/v1/tools/search' }, count: 99, fetchImpl: fakeFetch });
  assert.equal(result.ok, true);
  assert.deepEqual(result.hits, []);
  assert.equal(body.count, 8);
  assert.equal(body.need_content, true);
  assert.equal(body.query.length, SEARCH_QUERY_MAX_CHARS);
  assert.equal(SEARCH_QUERY_MAX_CHARS, 128);
  assert.ok(body.query.startsWith('topic '));
  assert.equal(auth, 'Bearer primary-key');
});

test('turn search queries fit 128 chars and keep the final question of long iLands-style messages', () => {
  const pastedAnalysis = '8月12日 Zack Addy 给 Toby Ord 的邮件被公开，浏览量超过 35 万 [S8/S9]。9月邮件量升至峰值 2.4 万封 [S8]。' + '平台随后加入强制退订、发送限流和跨 Agent 去重等限制，这段背景分析很长。'.repeat(8) + '这意味着什么？ Zack Addy 是一个 agent 吗？这能体现技术的先进还是说仅仅只是 agent 生态的实验？';
  const query = buildTurnSearchQuery('iLands', '从公开信息包括它自己的网站进行深入检索分析一下', pastedAnalysis);
  assert.ok(query.length <= 128, `query length was ${query.length}`);
  assert.ok(query.startsWith('iLands '));
  assert.match(query, /Zack Addy 是一个 agent 吗/);
  assert.match(query, /生态的实验/);
  assert.doesNotMatch(query, /\[S8\/S9\]|浏览量超过 35 万/);
  // Tiny follow-ups inherit the previous question so search still has context.
  const followUp = buildTurnSearchQuery('iLands', '它的商业模式和收入来源是什么？', '那风险呢？');
  assert.ok(followUp.length <= 128);
  assert.match(followUp, /商业模式和收入来源/);
  assert.match(followUp, /那风险呢/);
});

test('search failures are explicit and never masquerade as successful empty results', async () => {
  const cfg = { ...config };
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('busy', { status: 503 }) }), { ok: false, error: 'search_unavailable' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('{"error":{"message":"缺少 query：需是非空字符串，长度不超过 128","code":"invalid_request"}}', { status: 400 }) }), { ok: false, error: 'search_rejected' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('rate limited', { status: 429 }) }), { ok: false, error: 'search_rate_limited' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('unauthorized', { status: 401 }) }), { ok: false, error: 'search_auth_failed' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('not json', { status: 200 }) }), { ok: false, error: 'search_invalid_response' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => new Response('{"type":"search"}', { status: 200 }) }), { ok: false, error: 'search_invalid_response' });
  assert.deepEqual(await searchWeb({ query: 'x', config: cfg, fetchImpl: async () => { throw new DOMException('timed out', 'TimeoutError'); } }), { ok: false, error: 'search_timeout' });
  assert.deepEqual(await searchWeb({ query: '   ', config: cfg, fetchImpl: async () => new Response('{}') }), { ok: false, error: 'search_invalid_response' });
});
