# MILYONCHU / Cloudflare Pages deployment

The app is configured for Nitro's `cloudflare_pages` preset. Keep the Cloudflare Pages dashboard output directory and `wrangler.toml` aligned at `dist`. The Cloudflare Pages project must be named **milyonchu** for the requested hostname `milyonchu.pages.dev`.

## Pages build settings

- Git repository: `moellionaire/kapital-ve-emlak`
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Project name: `milyonchu`

The Pages hostname is assigned by the Cloudflare project name. If the existing Pages project has another name, its `pages.dev` hostname cannot simply be renamed; create a Pages project named `milyonchu` and connect this repository. Keep the Pages project connected to GitHub so pushes to `main` deploy automatically.

## Enable newsroom publishing

Create a Cloudflare KV namespace, for example `milyonchu-news`, then open the Pages project:

1. Settings → Functions → KV namespace bindings.
2. Add a binding with variable name `NEWS_KV` and select the namespace you created.
3. Settings → Variables and Secrets → Production.
4. Add a secret named `NEWS_ADMIN_TOKEN`. Use a long, random value and do not put it in GitHub or in the website source.
5. Redeploy the Pages project after adding bindings/secrets.

Then open `/xeberler`. The editorial form accepts the secret key and stores original MILYONCHU articles in KV. RSS headlines are fetched server-side from the configured publisher feeds. If the KV binding or secret is missing, public feed reading may still work but article publishing stays disabled.

## Data notes

- Market quotes are fetched server-side from Yahoo Finance's public chart endpoint. They may be delayed, unavailable or rate-limited; they are indicative only and are not trading prices.
- The public investor list shows ticker symbols only. It does not expose share counts, entry prices or portfolio weights.
- ANT and SPCX are intentionally excluded from quote requests until their instrument identities are verified.
- The language selector supports Azerbaijani, English and Russian for the shared navigation and the new Investor, Newsroom, and Architecture areas. The older long-form mortgage, real-estate, investment and business guides still need full professional translation before those pages can honestly be called fully trilingual.
