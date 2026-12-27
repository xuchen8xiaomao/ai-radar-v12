-- Knowledge compounding: research conversations, their evidence and archived reports.
-- Chat sessions and reports are private to the authenticated workspace; existing radar tables are untouched.

CREATE TABLE IF NOT EXISTS kr_sessions (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('product', 'technology')),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_kr_sessions_kind_updated
  ON kr_sessions (kind, updated_at DESC);

CREATE TABLE IF NOT EXISTS kr_messages (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL REFERENCES kr_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL CHECK (length(content) BETWEEN 1 AND 16000),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_kr_messages_session
  ON kr_messages (session_id, created_at ASC);

CREATE TABLE IF NOT EXISTS kr_sources (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL REFERENCES kr_sessions(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('url', 'article', 'web')),
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 240),
  url TEXT,
  content TEXT NOT NULL DEFAULT '',
  excerpt TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_kr_sources_session
  ON kr_sources (session_id, created_at ASC);

CREATE TABLE IF NOT EXISTS kr_reports (
  id TEXT PRIMARY KEY,
  session_id TEXT REFERENCES kr_sessions(id) ON DELETE SET NULL,
  kind TEXT NOT NULL CHECK (kind IN ('product', 'technology')),
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  data_json TEXT NOT NULL,
  sources_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_kr_reports_kind_updated
  ON kr_reports (kind, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_kr_reports_session
  ON kr_reports (session_id);
