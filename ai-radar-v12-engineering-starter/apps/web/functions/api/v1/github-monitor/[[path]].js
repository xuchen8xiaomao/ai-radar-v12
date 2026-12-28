import { previewApiOrigin } from '../_read.js';

const json = (value, status) => Response.json(value, { status, headers: { 'cache-control': 'no-store' } });
const READ_METHODS = new Set(['GET', 'HEAD']);

// Same-origin Pages gateway to the staging Worker's admin-only GitHub leaderboard monitor API.
// The admin cookie stays on the preview origin; cross-origin mutations are rejected here.
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (!['GET', 'POST'].includes(request.method)) return new Response(null, { status: 405 });
  if (!READ_METHODS.has(request.method) && request.headers.get('origin') !== url.origin)
    return json({ error: 'forbidden' }, 403);
  const headers = new Headers({ accept: 'application/json' });
  for (const key of ['cookie', 'content-type']) {
    const value = request.headers.get(key);
    if (value) headers.set(key, value);
  }
  try {
    return await env.PREVIEW_API.fetch(new Request(new URL(url.pathname + url.search, previewApiOrigin), {
      method: request.method,
      body: READ_METHODS.has(request.method) ? undefined : request.body,
      headers,
      redirect: 'manual',
    }));
  } catch {
    return json({ error: 'github_monitor_unavailable' }, 502);
  }
}
