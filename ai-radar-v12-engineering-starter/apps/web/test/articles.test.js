import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onRequestGet, previewApiOrigin } from '../functions/api/v1/articles.js';

test('returns the approved feed from the fixed staging read endpoint', async context => {
  const payload = { items: [{ id: 'sample', title: 'Astra' }] };
  const upstream = context.mock.fn(async () => Response.json(payload));
  const result = await onRequestGet({ env: { PREVIEW_API: { fetch: upstream } } });
  const [url, options] = upstream.mock.calls[0].arguments;
  assert.equal(url, previewApiOrigin + '/api/v1/articles?limit=50');
  assert.equal(options.method ?? 'GET', 'GET');
  assert.equal(options.redirect, 'error');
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
