import { readPreview } from './_read.js';
export { previewApiOrigin } from './_read.js';

export function onRequestGet(context) {
  return readPreview(context, 'articles', ['limit', 'source_id', 'collected_month', 'after']);
}
