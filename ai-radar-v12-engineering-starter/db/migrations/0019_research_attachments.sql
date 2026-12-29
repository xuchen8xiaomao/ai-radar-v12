-- Private research attachments / screenshots for Knowledge Compounding AI dialogues.
-- Metadata is separate from kr_sources (which keeps its url/article/web CHECK). The API merges attachment rows into
-- the session source list so they participate in evidence numbering, reports and citations like other research data.
-- Binary payloads are base64 text chunks; D1 rows stay small and portable. Attachments outlive a deleted session when
-- an archived report snapshot still links to them (session_id becomes NULL).

CREATE TABLE IF NOT EXISTS kr_attachments (
  id TEXT PRIMARY KEY,
  session_id TEXT REFERENCES kr_sessions(id) ON DELETE SET NULL,
  kind TEXT NOT NULL CHECK (kind IN ('attachment', 'image')),
  filename TEXT NOT NULL CHECK (length(trim(filename)) BETWEEN 1 AND 180),
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL CHECK (size BETWEEN 1 AND 8388608),
  sha256 TEXT NOT NULL,
  extracted_text TEXT NOT NULL DEFAULT '',
  excerpt TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_kr_attachments_session
  ON kr_attachments (session_id, created_at ASC);

CREATE TABLE IF NOT EXISTS kr_attachment_chunks (
  attachment_id TEXT NOT NULL REFERENCES kr_attachments(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL CHECK (chunk_index >= 0),
  data_b64 TEXT NOT NULL,
  PRIMARY KEY (attachment_id, chunk_index)
);
