import { defineEventHandler, getQuery, setHeader } from "h3";

type Article = {
  id: string; title: string; summary?: string; body?: string; url?: string;
  source?: string; sourceName?: string; category?: string; publishedAt?: string;
  image?: string; author?: string; language?: string;
};
type KvEnv = {
  NEWS_KV?: {
    list: (options?: { prefix?: string; limit?: number }) => Promise<{ keys: Array<{ name: string }> }>;
    get: (key: string) => Promise<string | null>;
  };
};

export default defineEventHandler(async (event) => {
  const env = (event.req as unknown as { runtime?: { cloudflare?: { env?: KvEnv } } }).runtime?.cloudflare?.env;
  const kv = env?.NEWS_KV;
  let articles: Article[] = [];
  let lastRun: { at?: string; published?: number; checked?: number } | null = null;

  if (kv) {
    try {
      const listed = await kv.list({ prefix: "article:", limit: 100 });
      const values = await Promise.all(listed.keys.map((key) => kv.get(key.name)));
      articles = values.flatMap((value) => {
        try {
          if (!value) return [];
          const parsed = JSON.parse(value) as Article;
          return parsed.id && parsed.title && parsed.body ? [parsed] : [];
        } catch { return []; }
      });
      const status = await kv.get("newsroom:last-run");
      if (status) {
        try { lastRun = JSON.parse(status) as typeof lastRun; } catch { lastRun = null; }
      }
    } catch {
      articles = [];
    }
  }

  const limit = Math.max(1, Math.min(50, Number(getQuery(event).limit) || 40));
  articles.sort((a, b) => (Date.parse(b.publishedAt || "") || 0) - (Date.parse(a.publishedAt || "") || 0));
  setHeader(event, "Cache-Control", "public, max-age=30, s-maxage=60, stale-while-revalidate=120");
  return {
    articles: articles.slice(0, limit),
    publishingEnabled: Boolean(kv),
    autoPublishingConfigured: Boolean(kv),
    lastRun,
    refreshedAt: new Date().toISOString(),
  };
});
