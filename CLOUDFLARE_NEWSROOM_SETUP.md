# MILYONCHU AI Newsroom: Cloudflare setup

The newsroom code is in `workers/newsroom-cron.ts`. It reads public RSS feeds, asks Cloudflare Workers AI to write a short Azerbaijani original report, and saves it into the same KV namespace that the Pages app reads. It checks source URLs to avoid republishing the same story. It publishes at most three articles per run.

## One-time Cloudflare setup

1. In Cloudflare, open **Workers & Pages → KV** and create a namespace if one does not already exist. If you already created `NEWS_KV` for the Pages site, reuse that exact namespace.
2. Copy the namespace ID and replace `REPLACE_WITH_YOUR_EXISTING_NEWS_KV_NAMESPACE_ID` in `wrangler.newsroom.toml`.
3. In **Workers & Pages**, create a Worker named `milyonchu-newsroom` and deploy this repository's `workers/newsroom-cron.ts` using Wrangler with `wrangler.newsroom.toml`. The Worker needs the Workers AI binding and the same KV namespace as the Pages app.
4. Keep the scheduled trigger `0 */4 * * *` (every four hours, UTC). Add a secret for the optional manual trigger with `npx wrangler secret put NEWS_CRON_TOKEN --config wrangler.newsroom.toml`. A manual POST to the Worker URL must include `Authorization: Bearer YOUR_SECRET`. Scheduled runs do not need this token.
5. In the Pages project's **Settings → Functions → KV namespace bindings**, bind the same namespace as `NEWS_KV`. Redeploy the Pages project after changing bindings.

## Existing Pages publishing settings

- `NEWS_ADMIN_TOKEN` is only needed for the manual editorial form.\n- `NEWS_CRON_TOKEN` protects manual runs of the separate scheduled Worker. Set it as a Worker secret, not as a public variable.
- `NEWS_KV` must point to the same namespace used by the scheduled Worker.
- Cloudflare Workers AI is usage-based. Review the current Workers AI pricing and usage limits before enabling frequent generation.

## Editorial and copyright safeguards

The worker creates short, independently worded reports from RSS headlines and summaries. It does not copy full publisher articles. Every generated article links to its original source. The model is instructed not to invent missing facts and to skip insufficient source material. This is an automated first draft; important financial, legal, market-moving or safety-related stories should be checked by a human before publication.

## Current limitations

- The first version generates Azerbaijani articles only. The site's AZ/EN/RU interface does not mean each generated article is translated into all three languages.
- RSS feeds do not cover every subject or every Azerbaijani source.
- A successful deployment and correct Cloudflare bindings are required before scheduled publishing begins.
