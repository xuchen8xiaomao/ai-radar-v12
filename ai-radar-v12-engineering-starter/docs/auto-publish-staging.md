# AI Radar V1.2 — automatic publication for staging

## Product rule

Ordinary RSS/Atom articles are published automatically after deterministic validation. Human review is reserved for major events, milestones, and editorial research reports.

The automatic article checks are:
- an enabled source is included in the authenticated ingest request;
- title is non-empty and within 500 characters;
- URL is HTTP(S), has no embedded credentials, and is within 2,048 characters;
- publication time parses as a valid date;
- language is `zh` or `en`;
- summary is text and no longer than 1,200 characters;
- duplicate URLs are idempotent.

The public article endpoint continues to return only rows with `published = 1`. AI-generated analysis is not fabricated: the current UI displays source-provided summaries and explicitly says deeper AI interpretation is not yet connected.

## Required GitHub Actions repository secrets

Open the repository's **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
|---|---|
| `AI_RADAR_API_URL` | `https://ai-radar-v12-preview-api.xuchen8xiaomao.workers.dev` |
| `AI_RADAR_INGEST_TOKEN` | A new random secret with at least 32 characters |
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token limited to the staging account's Worker deployment/secret-management permissions and D1 read access needed by Wrangler |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account ID that owns the staging Worker and D1 |

The same `AI_RADAR_INGEST_TOKEN` is installed as the private `INGEST_TOKEN` secret on the staging Worker by the deployment workflow. Do not commit or paste the token into source code, issues, or chat.

## Runtime behavior

- A manual run with `dry_run = true` only collects metadata and uploads artifacts; it does not write to D1.
- A manual run with `dry_run = false` sends validated articles to the staging Worker, then promotes eligible historical rows.
- A scheduled run every six hours sends validated articles and then calls the protected publication endpoint.
- Scheduled runs fail clearly if the required secrets are absent, rather than reporting a misleading green dry-run.
- The protected backfill endpoint only promotes unpublished rows that satisfy the deterministic field checks and whose source remains enabled. It is idempotent.
- The API deployment workflow runs on main changes under `apps/api`, sets the Worker secret, deploys the staging Worker, and checks its health.
- The Pages project remains a separate staging frontend; its Git integration should publish main changes.

## No production changes

The Worker uses the D1 binding in `apps/api/wrangler.toml`, which is the V1.2 staging database. No production database, V1 website, or production resource is referenced by these steps.
