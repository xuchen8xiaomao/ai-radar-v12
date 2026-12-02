import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onRequestGet as getSources } from '../functions/api/v1/sources.js';
import { onRequestGet as getChecks } from '../functions/api/v1/source-checks.js';
import { onRequestGet, previewApiOrigin } from '../functions/api/v1/articles.js';

test('returns the approved feed from the fixed staging read endpoint', async context => {
  const payload = { items: [{ id: 'sample', title: 'Astra' }] };
  const upstream = context.mock.fn(async () => Response.json(payload));
  const result = await onRequestGet({ env: { PREVIEW_API: { fetch: upstream } } });
  const [request] = upstream.mock.calls[0].arguments;
  assert.equal(request.url, previewApiOrigin + '/api/v1/articles?limit=50');
  assert.equal(request.method, 'GET');
  assert.equal(request.redirect, 'manual');
  assert.equal(result.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await result.json(), payload);
});

test('returns a controlled error on upstream HTTP, HTML and network failures', async context => {
  const upstream = context.mock.fn();
  upstream.mock.mockImplementationOnce(async () => new Response('unavailable', { status: 503 }));
  upstream.mock.mockImplementationOnce(async () => new Response('<html>Login</html>'), 1);
  upstream.mock.mockImplementationOnce(async () => { throw new TypeError('network error'); }, 2);
  for (let index = 0; index < 3; index++) {
    const result = await onRequestGet({ env: { PREVIEW_API: { fetch: upstream } } });
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { error: 'articles_unavailable' });
  }
  assert.equal(upstream.mock.callCount(), 3);
});

test('forwards the approved query parameters and fixed public paths', async context => {
  const upstream = context.mock.fn(async () => Response.json({ items: [] }));
  const env = { PREVIEW_API: { fetch: upstream } };
  await onRequestGet({ env, request: new Request('https://pages.example/api/v1/articles?source_id=a&source_id=b&url=https://other.example') });
  await getSources({ env, request: new Request('https://pages.example/api/v1/sources?source_id=a') });
  await getChecks({ env, request: new Request('https://pages.example/api/v1/source-checks?source_id=a&limit=5&offset=10') });
  assert.deepEqual(upstream.mock.calls.map(call => call.arguments[0].url), [
    previewApiOrigin + '/api/v1/articles?limit=50&source_id=a&source_id=b',
    previewApiOrigin + '/api/v1/sources',
    previewApiOrigin + '/api/v1/source-checks?source_id=a&limit=5&offset=10',
  ]);
});
