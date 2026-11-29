export const previewApiOrigin = 'https://ai-radar-v12-preview-api.xuchen8xiaomao.workers.dev';
const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

export async function onRequestGet({ env }) {
  try {
    const upstream = await env.PREVIEW_API.fetch(previewApiOrigin + '/api/v1/articles?limit=50', {
      headers: { accept: 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (upstream.ok && upstream.headers.get('content-type')?.includes('application/json')) {
      return new Response(upstream.body, { headers });
    }
  } catch {
    // Report a temporary upstream failure without exposing upstream details.
  }
  return new Response('{"error":"articles_unavailable"}', { status: 502, headers });
}
