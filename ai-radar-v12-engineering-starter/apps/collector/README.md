# AI Radar V1.2 — RSS collection MVP

This is a **staging-only** collection pipeline. It uses free, publicly accessible RSS/Atom article metadata. It does not crawl full articles, assign credible heat/importance scores, or auto-publish anything.

## Included files

- `sources.json`: initial four candidate RSS feeds (OpenAI, Google DeepMind, Hugging Face, arXiv cs.AI). Some may change or block access; check the first run's warnings and update sources accordingly.
- `collect.py`: Python standard-library RSS/Atom collector; dry-run by default.
- `/.github/workflows/collect-ai-v12.yml`: GitHub Action at the **repository root**, manually runnable and scheduled every six hours in UTC.

## Safe first test

After the PR is merged, visit **GitHub → Actions → Collect AI Radar V1.2 (staging) → Run workflow**. Leave `dry_run = true`. The workflow uploads `collector-output.json` as an Actions artifact; it does not write to D1. Check the collector log for RSS failures before enabling ingestion.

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
