export const previewApiOrigin = 'https://ai-radar-v12-preview-api.xuchen8xiaomao.workers.dev';
const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

export async function readPreview({ env, request }, resource, allowed) {
  const upstreamUrl = new URL('/api/v1/' + resource, previewApiOrigin);
  const query = new URL(request?.url ?? previewApiOrigin).searchParams;
  if (resource === 'articles' && !query.has('limit')) upstreamUrl.searchParams.set('limit', '50');
  for (const name of allowed) {
    for (const value of query.getAll(name)) upstreamUrl.searchParams.append(name, value);
  }
  try {
    const upstream = await env.PREVIEW_API.fetch(new Request(upstreamUrl, {
      headers: { accept: 'application/json' },
      redirect: 'manual',
    }));
    if ((upstream.ok || upstream.status === 400) && upstream.headers.get('content-type')?.includes('application/json')) {
      return new Response(upstream.body, { status: upstream.status, headers });
    }
    console.warn('Staging read returned an unexpected response', upstream.status);
  } catch {
    console.error('Staging read service call failed');
  }
  return new Response(JSON.stringify({ error: resource.replaceAll('-', '_') + '_unavailable' }), { status: 502, headers });
}
