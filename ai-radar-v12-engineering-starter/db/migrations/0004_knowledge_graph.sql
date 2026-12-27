-- AI Radar V1.2 · knowledge graph MVP (staging)
-- A keyword is a first-class entry; attributes are reusable labels linked many-to-many.

CREATE TABLE kg_entries (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 80),
  category TEXT NOT NULL CHECK(category IN ('concept', 'technology', 'product')),
  appeared_on TEXT NOT NULL CHECK(
    appeared_on GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
  ),
  summary TEXT NOT NULL CHECK(length(trim(summary)) BETWEEN 1 AND 2000),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE UNIQUE INDEX idx_kg_entries_name ON kg_entries(name COLLATE NOCASE);
CREATE INDEX idx_kg_entries_appeared ON kg_entries(appeared_on DESC, id);
CREATE INDEX idx_kg_entries_category ON kg_entries(category, appeared_on DESC, id);

CREATE TABLE kg_attributes (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 40),
  name_key TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);

CREATE TABLE kg_entry_attributes (
  entry_id TEXT NOT NULL REFERENCES kg_entries(id) ON DELETE CASCADE,
  attribute_id TEXT NOT NULL REFERENCES kg_attributes(id) ON DELETE CASCADE,
  PRIMARY KEY (entry_id, attribute_id)
);

CREATE INDEX idx_kg_entry_attributes_attribute ON kg_entry_attributes(attribute_id, entry_id);
