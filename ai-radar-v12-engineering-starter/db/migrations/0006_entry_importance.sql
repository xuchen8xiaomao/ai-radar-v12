-- Add an editable importance score to every keyword.
-- 1 = lowest emphasis, 50 = regular baseline (also the default for legacy rows), 100 = highest.
-- The timeline maps this score to label size; the value itself stays a plain integer so it is easy to edit and sort.

ALTER TABLE kg_entries
ADD COLUMN importance INTEGER NOT NULL DEFAULT 50 CHECK (importance BETWEEN 1 AND 100);

CREATE INDEX idx_kg_entries_importance ON kg_entries (importance DESC);
