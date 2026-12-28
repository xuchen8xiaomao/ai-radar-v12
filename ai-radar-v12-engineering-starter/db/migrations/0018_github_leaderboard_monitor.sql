-- Daily GitHub leaderboard monitoring: observations, AI triage decisions, and audit runs.
-- Rows only enter kg_entries through the same canonical-name dedupe rules used by the Knowledge Graph.

CREATE TABLE IF NOT EXISTS gh_monitor_runs (
  id TEXT PRIMARY KEY,
  trigger TEXT NOT NULL CHECK (trigger IN ('cron', 'manual')),
  started_at TEXT NOT NULL,
  finished_at TEXT,
  status TEXT NOT NULL CHECK (status IN ('running', 'completed', 'partial', 'failed')),
  stats_json TEXT NOT NULL DEFAULT '{}',
  error TEXT
);

CREATE INDEX IF NOT EXISTS idx_gh_monitor_runs_started ON gh_monitor_runs (started_at DESC);

CREATE TABLE IF NOT EXISTS gh_repos (
  repo_id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  html_url TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  language TEXT,
  topics_json TEXT NOT NULL DEFAULT '[]',
  stars INTEGER NOT NULL DEFAULT 0,
  forks INTEGER NOT NULL DEFAULT 0,
  stars_gained INTEGER,
  github_created_at TEXT,
  github_pushed_at TEXT,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  source_keys_json TEXT NOT NULL DEFAULT '[]',
  triage_status TEXT NOT NULL DEFAULT 'pending' CHECK (triage_status IN ('pending', 'processed')),
  triage_attempts INTEGER NOT NULL DEFAULT 0,
  ai_related INTEGER,
  candidate_name TEXT,
  category TEXT,
  importance INTEGER,
  summary TEXT,
  attributes_json TEXT NOT NULL DEFAULT '[]',
  decision TEXT CHECK (decision IN ('pending', 'inserted', 'duplicate', 'not_ai', 'skipped', 'invalid', 'error')),
  decision_reason TEXT,
  kg_entry_id TEXT,
  processed_at TEXT,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_gh_repos_pending ON gh_repos (triage_status, stars DESC);
CREATE INDEX IF NOT EXISTS idx_gh_repos_decision ON gh_repos (decision, processed_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_gh_repos_full_name ON gh_repos (full_name COLLATE NOCASE);

CREATE TABLE IF NOT EXISTS gh_monitor_rankings (
  run_id TEXT NOT NULL REFERENCES gh_monitor_runs(id) ON DELETE CASCADE,
  source_key TEXT NOT NULL,
  repo_id TEXT NOT NULL REFERENCES gh_repos(repo_id) ON DELETE CASCADE,
  rank INTEGER NOT NULL,
  stars INTEGER NOT NULL DEFAULT 0,
  stars_gained INTEGER,
  captured_at TEXT NOT NULL,
  PRIMARY KEY (run_id, source_key, repo_id)
);

CREATE INDEX IF NOT EXISTS idx_gh_rankings_repo ON gh_monitor_rankings (repo_id, captured_at DESC);
CREATE INDEX IF NOT EXISTS idx_gh_rankings_source ON gh_monitor_rankings (source_key, run_id, rank);
