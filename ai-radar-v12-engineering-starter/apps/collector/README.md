# AI Radar V1.2 — RSS collection

This is a **staging-only** collection pipeline. It uses free, publicly accessible RSS/Atom article metadata. It does not crawl full articles, assign credible heat/importance scores, or auto-publish anything.

## Included files

- `sources.json` configures OpenAI, Google DeepMind, Hugging Face, the five arXiv RSS feeds `cs.CV`, `cs.RO`, `cs.LG`, `cs.AI` and `cs.CL`, 雷峰网 AI, 量子位 and 36氪.
- `collect.py`: Python standard-library RSS/Atom collector; dry-run by default.
- `arxiv_research.py` extracts RSS research metadata, merges arXiv records and applies topic keywords.
- `/.github/workflows/collect-ai-v12.yml`: GitHub Action at the **repository root**, manually runnable and scheduled every six hours in UTC.

## arXiv metadata and research triage

The collector reads each feed and keeps up to 15 valid entries per source per run. 36氪 uses a 30-entry cap because its full-site feed is filtered first. arXiv feeds cover daily announcements, including cross-listings and replacements. They can be empty on weekends or holidays. A failed feed is logged and the other feeds continue. See the [arXiv RSS specification](https://info.arxiv.org/help/rss_specifications.html).

Each paper is keyed by its versionless arXiv ID. Its canonical `https://arxiv.org/abs/<id>` URL is used for ingest and across runs. When the same paper is collected multiple times in a run, the newest explicit version wins, followed by a copy with an abstract and then configuration order. The existing `arxiv-cs-ai` source ID is retained. Earlier D1 rows with the same canonical URL are already covered by the Worker's URL hash and unique constraint. Earlier rows with URL aliases or version suffixes may coexist until a separately reviewed cleanup. The current insert-only ingest also keeps previously stored summaries and source IDs on retries or replacements.

## 36氪 AI filter

The 36氪 feed is the full-site feed, so it mixes AI coverage with general business news. Sources with `ai_only: true` keep an article only when its title or short `<summary>` matches an explicit AI term; the full article body is not used, because a passing AI mention would otherwise pull in unrelated stories. Broad terms such as 英伟达/台积电/芯片 are intentionally omitted to keep financing and governance stories out. `max_articles` can override the default 15-entry cap after filtering; 36氪 uses 30.

The run writes two JSON files.

- `collector-output.json` contains the existing ingest source and article fields. For arXiv, `summary` contains up to 1,200 UTF-16 code units of the author abstract, and `published_at` is the feed announcement date. Uploads are split at the Worker limits of 100 articles and 250,000 bytes per request. A failed upload stops subsequent batches. A retry safely replays committed batches by URL.
- `collector-output.research.json` uses `schema_version: 1`. Join its `papers` to articles by `url`. Each paper includes `arxiv_id`, `version` (nullable), `title`, `announcement_at`, the normalized RSS author `abstract`, the union of RSS `categories`, and `sources` with the original URLs, GUIDs, feed categories, declared categories and announcement types from this run. For a custom `--output`, the research file uses the same directory and basename with a `.research.json` suffix.

`relevance.method` identifies the keyword-rule version. `relevance.matches` records candidate topic labels and the matched terms from the title and author abstract. Empty matches leave the paper eligible for ingest. Topic rules can miss synonyms or match incidental mentions and should be reviewed before assigning topics or tracks. A future summarizer can consume the research JSON and use the author abstract as its input. Event-level `scores`, `event_topics.relevance` and `event_tracks` remain under the existing review model. The research JSON is an Actions artifact with seven-day retention. Long-term storage of provenance or generated analysis would require a separately reviewed schema or storage decision.

## Safe first test

Pull requests run offline tests without fetching feeds or accessing ingest credentials. To run the same tests locally from the repository root:

```sh
python -m unittest discover -s ai-radar-v12-engineering-starter/apps/collector -p 'test_*.py'
```

For a live dry run after merge, visit **GitHub → Actions → Collect AI Radar V1.2 (staging) → Run workflow** and leave `dry_run = true`. Inspect both files in the Actions artifact and check the log for RSS failures before enabling ingestion.

## Enabling ingestion later — only after validating first run

1. Deploy the API code in `apps/api/src/index.ts` to the separate staging Worker `ai-radar-v12-preview-api`.
2. Set a long random **Worker secret** `INGEST_TOKEN` under the staging Worker's settings. Never commit this value.
3. Set GitHub Actions **repository secrets**:
   - `AI_RADAR_API_URL`: actual HTTPS URL of the staging Worker (without a trailing slash).
   - `AI_RADAR_INGEST_TOKEN`: same random value as `INGEST_TOKEN`.
4. Run workflow manually with `dry_run = false`; only then will the collector POST articles to `/api/v1/internal/ingest` and insert them with `published = 0`.
5. Verify in D1 Console: `SELECT COUNT(*) FROM articles WHERE published = 0;`. Existing public `/api/v1/articles` intentionally returns only approved `published = 1` articles.

The scheduled job will also upload once both repository secrets exist. Until then, scheduled runs are dry-runs. If you want all scheduled runs to remain dry-runs, do not add the repository secrets.

## Operational and security notes

- The first release **does not** provide an admin review UI, authenticated approve endpoint, event clustering, or heat scoring.
- For now, approval and published-article editing must be implemented safely in a later PR, **not** exposed through the unauthenticated public Worker.
- Keep the legacy V1 repository and any production database unchanged.
- Do not make the token or unpublished articles public.
- RSS/Atom links and metadata can be inaccurate; manually verify source quality and licensing before use.
- GitHub Actions cron schedules run in UTC and can be delayed.
