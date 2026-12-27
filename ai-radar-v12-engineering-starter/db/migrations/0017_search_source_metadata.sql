-- Real-time web search results keep their publication date so reports can show how current each source is.
-- Existing URL/article sources remain valid with NULL publication date.

ALTER TABLE kr_sources ADD COLUMN published_date TEXT;
