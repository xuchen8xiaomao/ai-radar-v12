import { previewApiOrigin } from './_read.js';

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (!['GET', 'POST'].includes(request.method)) return new Response(null, { status: 405 });
  if (request.method === 'POST' && request.headers.get('origin') !== url.origin)
    return new Response(null, { status: 403 });
  const headers = new Headers();
  for (const key of ['cookie', 'content-type']) {
    const value = request.headers.get(key);
    if (value) headers.set(key, value);
  }
  try {
    return await env.PREVIEW_API.fetch(new Request(new URL(url.pathname + url.search, previewApiOrigin), {
      method: request.method, body: request.body, headers, redirect: 'manual',
    }));
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502, headers: { 'cache-control': 'no-store' } });
  }
}
