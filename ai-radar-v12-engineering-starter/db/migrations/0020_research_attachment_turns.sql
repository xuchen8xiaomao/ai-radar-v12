-- Composer staging + per-turn attachment history for Knowledge Compounding.
-- Files uploaded through the composer stay pending until the user sends a message with them.
-- On a successful reply they become committed history linked to that user message; image display_name stores
-- the model's <=8-character semantic name. Existing attachments from 0019 are treated as committed/session history.

ALTER TABLE kr_attachments ADD COLUMN status TEXT NOT NULL DEFAULT 'committed' CHECK (status IN ('pending', 'committed'));
ALTER TABLE kr_attachments ADD COLUMN display_name TEXT;
ALTER TABLE kr_attachments ADD COLUMN message_id TEXT REFERENCES kr_messages(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_kr_attachments_status ON kr_attachments (session_id, status, created_at);
CREATE INDEX IF NOT EXISTS idx_kr_attachments_message ON kr_attachments (message_id);
