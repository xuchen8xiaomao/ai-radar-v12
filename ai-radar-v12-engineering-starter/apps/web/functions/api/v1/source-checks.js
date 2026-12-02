import { readPreview } from './_read.js';

export function onRequestGet(context) {
  return readPreview(context, 'source-checks', ['source_id', 'limit', 'offset']);
}
