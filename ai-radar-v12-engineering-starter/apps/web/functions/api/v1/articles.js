export const previewApiOrigin = 'https://ai-radar-v12-preview-api.xuchen8xiaomao.workers.dev';
const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

export async function onRequestGet({ env }) {
  try {
    const request = new Request(previewApiOrigin + '/api/v1/articles?limit=50', {
      headers: { accept: 'application/json' },
      redirect: 'manual',
    });
    const upstream = await env.PREVIEW_API.fetch(request);
    if (upstream.ok && upstream.headers.get('content-type')?.includes('application/json')) {
      return new Response(upstream.body, { headers });
    }
    console.warn('Staging articles returned an unexpected response', upstream.status);
  } catch (error) {
    console.error('Staging articles service call failed', error);
  }
  return new Response('{"error":"articles_unavailable"}', { status: 502, headers });
}
