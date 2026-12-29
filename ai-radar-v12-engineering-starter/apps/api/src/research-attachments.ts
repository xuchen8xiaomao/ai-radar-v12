/**
 * Private research attachments and screenshots.
 * Raw bytes are stored as base64 text chunks in D1 (no binary binding quirks); metadata lives in kr_attachments.
 * Raster screenshots are sent to the multimodal model; plain-text attachments are extracted for grounding.
 * Other documents remain downloadable attachments with an honest "no readable text extracted" note.
 */

export const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024;
export const MAX_ATTACHMENTS_PER_SESSION = 20;
export const MAX_ATTACHMENTS_TOTAL_BYTES = 64 * 1024 * 1024;
export const ATTACHMENT_CHUNK_CHARS = 240_000;
const MAX_EXTRACTED_CHARS = 30_000;

export type AttachmentKind = 'attachment' | 'image';
export type PreparedAttachment = {
  kind: AttachmentKind;
  filename: string;
  mimeType: string;
  size: number;
  sha256: string;
  extractedText: string;
  excerpt: string;
};

export function attachmentFilename(raw: string | null | undefined) {
  const base = (raw ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').split(/[\\/]/).pop() ?? '';
  const name = base.normalize('NFC').replace(/\s+/g, ' ').trim();
  return name.slice(0, 180) || '未命名附件';
}

export function formatAttachmentSize(size: number) {
  if (!Number.isFinite(size) || size <= 0) return '0 B';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(size < 10 * 1024 ? 1 : 0)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

/** Detect raster format from magic bytes. SVG is intentionally excluded: it is never served inline or sent as an image. */
export function sniffImageMime(bytes: Uint8Array): 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif' | null {
  const starts = (...signature: number[]) => signature.every((value, index) => bytes[index] === value);
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'image/png';
  if (starts(0xff, 0xd8, 0xff)) return 'image/jpeg';
  if (starts(0x47, 0x49, 0x46, 0x38, 0x37, 0x61) || starts(0x47, 0x49, 0x46, 0x38, 0x39, 0x61)) return 'image/gif';
  if (starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'image/webp';
  return null;
}

const TEXT_EXTENSIONS = new Set([
  'txt', 'text', 'md', 'markdown', 'mdx', 'csv', 'tsv', 'json', 'jsonl', 'yaml', 'yml', 'toml', 'ini', 'xml', 'html', 'htm', 'css', 'scss',
  'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'py', 'java', 'kt', 'go', 'rs', 'c', 'h', 'cc', 'cpp', 'hpp', 'cs', 'php', 'rb', 'swift', 'scala', 'sh', 'bash', 'ps1', 'sql', 'graphql', 'gql', 'vue', 'svelte', 'log', 'tex', 'bib', 'env', 'gitignore',
]);
const MARKUP_EXTENSIONS = new Set(['html', 'htm', 'xml', 'svg', 'xhtml']);

function decodeEntities(value: string) {
  const named: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, key: string) => {
    if (key.startsWith('#x') || key.startsWith('#X')) { const code = Number.parseInt(key.slice(2), 16); return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' '; }
    if (key.startsWith('#')) { const code = Number.parseInt(key.slice(1), 10); return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' '; }
    return named[key.toLowerCase()] ?? ' ';
  });
}

function readableText(bytes: Uint8Array, extension: string) {
  // Trim UTF-8 BOM, decode non-fatally, then reject obvious binary garbage / NUL-heavy payloads.
  let text: string;
  try { text = new TextDecoder('utf-8', { fatal: false }).decode(bytes); } catch { return ''; }
  text = text.replace(/^\ufeff/, '');
  const sample = text.slice(0, 4000);
  const bad = (sample.match(/\ufffd/g)?.length ?? 0) + (sample.match(/\u0000/g)?.length ?? 0);
  if (bad > Math.max(4, sample.length * 0.02)) return '';
  if (MARKUP_EXTENSIONS.has(extension)) {
    text = text.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
    text = decodeEntities(text);
  }
  text = text.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return text.slice(0, MAX_EXTRACTED_CHARS);
}

function hex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function prepareAttachment(filenameRaw: string | null | undefined, declaredMime: string, bytes: Uint8Array): Promise<{ ok: true; value: PreparedAttachment } | { ok: false; error: 'invalid_attachment' }> {
  if (!bytes.byteLength || bytes.byteLength > MAX_ATTACHMENT_BYTES) return { ok: false, error: 'invalid_attachment' };
  const filename = attachmentFilename(filenameRaw);
  const extension = filename.includes('.') ? filename.split('.').pop()!.toLowerCase() : '';
  const imageMime = sniffImageMime(bytes);
  const declaredImage = declaredMime.toLowerCase().startsWith('image/');
  if (declaredImage || (imageMime && ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(extension))) {
    // It claims to be (or is named as) a raster image but fails signature validation → reject instead of misclassifying.
    if (!imageMime) return { ok: false, error: 'invalid_attachment' };
    const digest = hex(await crypto.subtle.digest('SHA-256', bytes));
    return { ok: true, value: {
      kind: 'image', filename, mimeType: imageMime, size: bytes.byteLength, sha256: digest, extractedText: '',
      excerpt: `用户上传的截图「${filename}」（${imageMime}，${formatAttachmentSize(bytes.byteLength)}）。截图已作为视觉证据随本轮消息附上。`,
    } };
  }
  const textCandidate = TEXT_EXTENSIONS.has(extension) || declaredMime.toLowerCase().startsWith('text/') || ['application/json', 'application/xml', 'application/javascript', 'application/x-yaml'].includes(declaredMime.toLowerCase());
  const extractedText = textCandidate ? readableText(bytes, extension) : '';
  const isText = Boolean(extractedText);
  const mimeType = isText ? 'text/plain; charset=utf-8' : 'application/octet-stream';
  const digest = hex(await crypto.subtle.digest('SHA-256', bytes));
  const kindNote = isText
    ? `已提取可读文本（${extractedText.length.toLocaleString('zh-CN')} 字符），可作为研究资料引用。`
    : '该文件已保存供查看与下载；当前只能自动读取纯文本类附件，未从二进制文档或图片文件中提取正文。';
  return { ok: true, value: {
    kind: 'attachment', filename, mimeType, size: bytes.byteLength, sha256: digest, extractedText,
    excerpt: `用户上传的附件「${filename}」（${formatAttachmentSize(bytes.byteLength)}）。${kindNote}`,
  } };
}

/** Base64 of the complete byte stream, split into D1-safe text chunks. Joining the pieces restores the exact string. */
export function bytesToBase64Chunks(bytes: Uint8Array): string[] {
  const pieces: string[] = [];
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    const slice = bytes.subarray(offset, Math.min(bytes.length, offset + 0x8000));
    pieces.push(String.fromCharCode(...slice));
  }
  const encoded = btoa(pieces.join(''));
  const chunks: string[] = [];
  for (let offset = 0; offset < encoded.length; offset += ATTACHMENT_CHUNK_CHARS) chunks.push(encoded.slice(offset, offset + ATTACHMENT_CHUNK_CHARS));
  return chunks;
}

export function base64ToBytes(encoded: string) {
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}
