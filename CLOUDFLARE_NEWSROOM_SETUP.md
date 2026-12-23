# MILYONCHU RSS Newsroom: zero-budget setup

This version does not use a paid AI API or a Workers AI binding. It reads public RSS feeds, saves up to five new headlines and short publisher-provided excerpts per scheduled run, and displays them on the MILYONCHU site. It does not claim that RSS excerpts are original AI-written articles or translations.

## One-time Cloudflare setup

1. Create or reuse a Cloudflare KV namespace for the site.
2. Replace `REPLACE_WITH_YOUR_EXISTING_NEWS_KV_NAMESPACE_ID` in `wrangler.newsroom.toml` with that namespace's ID.
3. Deploy the Worker from this repository using `wrangler.newsroom.toml`. The Worker and the Pages project must use the same KV namespace under the binding name `NEWS_KV`.
4. Keep the cron schedule `0 */4 * * *` (every four hours UTC).
5. In the Pages project's Functions settings, bind that same KV namespace as `NEWS_KV`, then redeploy the Pages site.

## What is free and what is not

- This code does not call a paid AI provider.
- Cloudflare's free-plan quotas and limits still apply; check the current Cloudflare plan limits.
- A Worker deployment and KV namespace are still required for scheduled publishing. The repository code alone does not activate a Worker or create the namespace.
- If the Worker has not been deployed or KV has not been bound to Pages, the newsroom will remain empty.

## Editorial and copyright notes

- The page displays a publisher's RSS headline and a short attributed excerpt, not a copied full article.
- Each item links to its original publisher page.
- The excerpt may remain in the source language. No automatic Azerbaijani translation is claimed.
- RSS feeds can change, fail, or provide incomplete metadata. Check important financial or market-moving stories against the original source.

## Manual editorial publishing

The existing editorial form still uses `NEWS_ADMIN_TOKEN` and the Pages `NEWS_KV` binding. Keep the token private; never put it in frontend code.
