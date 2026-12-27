# MILYONCHU live newsroom

## Public news feed

The public newsroom uses the Cloudflare Pages Function at `functions/api/news.ts`.

- It fetches the configured public RSS feeds when the news API is requested.
- The news page requests fresh data on first load, when the tab becomes visible again, and every five minutes while open.
- Cloudflare's edge cache keeps responses for up to five minutes and may serve a stale response briefly while refreshing.
- The API supports `lang=az`, `lang=en`, and `lang=ru`. Headlines and publisher-provided summaries are translated on the server through Google's public translation endpoint. If that external endpoint is unavailable or rate-limited, the API marks the affected stories as source-language fallback instead of pretending they were translated.
- Original publisher attribution and links are preserved. The site displays headlines and short RSS excerpts, not full copied articles.

No KV namespace, editor token, paid AI API, or separate scheduled Worker is required for this live RSS feed. The optional editorial publishing workflow is separate and is not needed for automatic RSS updates.

## Deployment requirements

Cloudflare Pages must be connected to this GitHub repository and deploy the `main` branch. Keep the repository's `functions/` directory in the Pages project so `functions/api/news.ts` is deployed as `/api/news`.

The build output directory is `dist`, matching the Cloudflare Pages project configuration. The project name should remain `milyonchu` for `milyonchu.pages.dev`.

## Health check

Open these URLs after a Pages deployment:

- `/api/news?limit=30&lang=az`
- `/api/news?limit=30&lang=en`
- `/api/news?limit=30&lang=ru`

Check `articlesFound`, `diagnostics`, `language`, and `translationFallbacks`. A feed can temporarily fail or a public translation endpoint can rate-limit requests; those are external services and cannot be guaranteed to have 100% uptime. The API exposes source and translation fallback status so failures are visible rather than silently presented as successful translations.

## Optional editorial publishing

The separate Worker in `workers/newsroom-cron.ts` is only for importing stories into a persistent editorial archive. It requires a real Cloudflare KV namespace ID and a deployed Worker with a cron trigger. Do not configure it unless persistent archive publishing is specifically needed. It is not part of the live RSS display path.
