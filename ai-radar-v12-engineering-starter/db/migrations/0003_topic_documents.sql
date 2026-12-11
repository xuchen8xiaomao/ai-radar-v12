CREATE TABLE topic_documents (
  id TEXT PRIMARY KEY NOT NULL,
  topic TEXT NOT NULL CHECK (topic IN ('world-model', 'physical-ai')),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_topic_documents_order ON topic_documents (topic, created_at DESC, id DESC);
