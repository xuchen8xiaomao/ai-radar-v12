-- Reports are generated as drafts. Only an explicit archive action makes them visible in the knowledge pool.
-- Reports created before this migration were already saved to the pool, so they become archived.

ALTER TABLE kr_reports ADD COLUMN status TEXT NOT NULL DEFAULT 'archived' CHECK (status IN ('draft', 'archived'));
ALTER TABLE kr_reports ADD COLUMN archived_at TEXT;

UPDATE kr_reports SET archived_at = updated_at WHERE archived_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_kr_reports_kind_status_archived
  ON kr_reports (kind, status, archived_at DESC, updated_at DESC);
