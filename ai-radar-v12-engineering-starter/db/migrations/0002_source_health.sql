ALTER TABLE sources ADD COLUMN verification_note TEXT;

CREATE TABLE source_checks (
  source_id TEXT NOT NULL REFERENCES sources(id),
  run_id TEXT NOT NULL,
  checked_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('success', 'failure')),
  article_count INTEGER NOT NULL CHECK(article_count >= 0),
  error_code TEXT CHECK(error_code IN ('empty_feed', 'invalid_feed', 'fetch_failed')),
  PRIMARY KEY (source_id, run_id)
);
CREATE INDEX idx_source_checks_latest ON source_checks(source_id, checked_at DESC, run_id DESC);
CREATE INDEX idx_source_checks_success ON source_checks(source_id, checked_at DESC) WHERE status = 'success';
CREATE INDEX idx_articles_source_published ON articles(source_id, published_at DESC) WHERE published = 1;
