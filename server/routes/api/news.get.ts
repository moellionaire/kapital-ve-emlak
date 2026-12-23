import { defineEventHandler, getQuery, setHeader } from "h3";

type Article = { id: string; title: string; summary: string; url: string; source: string; category: string; publishedAt: string; image?: string; author?: string };
type KvEnv = { NEWS_KV?: { list: (options?: { prefix?: string; limit?: number }) => Promise<{ keys: Array<{ name: string }> }>; get: (key: string) => Promise<string | null> } };

const FEEDS = [
  { source: "MIT Technology Review", category: "Science & technology", url: "https://www.technologyreview.com/feed/" },
  { source: "Google AI", category: "Artificial intelligence", url: "https://blog.google/technology/ai/rss/" },
  { source: "NVIDIA Newsroom", category: "Semiconductors & AI", url: "https://nvidianews.nvidia.com/rss.xml" },
];

function decodeXml(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/<[^>]+>/g, "").trim();
}
function field(xml: string, tag: string) {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"));
  return match?.[1] ? decodeXml(match[1]) : "";
}
async function readFeed(feed: (typeof FEEDS)[number]): Promise<Article[]> {
  try {
    const response = await fetch(feed.url, { headers: { "User-Agent": "MILYONCHU Newsroom/1.0", "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml" } });
    if (!response.ok) return [];
    const xml = await response.text();
    const chunks = xml.match(/<(item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    return chunks.slice(0, 12).map((chunk, index) => {
      const title = field(chunk, "title");
      const link = field(chunk, "link") || chunk.match(/<link[^>]+href=["']([^"']+)["']/i)?.[1] || "";
      const date = field(chunk, "pubDate") || field(chunk, "published") || field(chunk, "updated") || new Date().toISOString();
      const summary = field(chunk, "description") || field(chunk, "summary") || "";
      const image = chunk.match(/<media:content[^>]+url=["']([^"']+)["']/i)?.[1] || chunk.match(/<enclosure[^>]+url=["']([^"']+)["']/i)?.[1];
      return { id: `feed-${feed.source.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index}-${encodeURIComponent(title).slice(0, 40)}`, title, summary: summary.slice(0, 360), url: link, source: feed.source, category: feed.category, publishedAt: Number.isNaN(Date.parse(date)) ? new Date().toISOString() : new Date(date).toISOString(), ...(image ? { image } : {}) };
    }).filter((item) => item.title && item.url.startsWith("http"));
  } catch { return []; }
}

export default defineEventHandler(async (event) => {
  const env = (event.req as unknown as { runtime?: { cloudflare?: { env?: KvEnv } } }).runtime?.cloudflare?.env;
  const kv = env?.NEWS_KV;
  const [feedLists, published] = await Promise.all([
    Promise.all(FEEDS.map(readFeed)),
    (async () => {
      if (!kv) return [] as Article[];
      try {
        const listed = await kv.list({ prefix: "article:", limit: 100 });
        const values = await Promise.all(listed.keys.map((key) => kv.get(key.name)));
        return values.flatMap((value) => { try { return value ? [JSON.parse(value) as Article] : []; } catch { return []; } });
      } catch { return []; }
    })(),
  ]);
  const limit = Math.max(1, Math.min(50, Number(getQuery(event).limit) || 30));
  const articles = [...published, ...feedLists.flat()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, limit);
  setHeader(event, "Cache-Control", "public, max-age=120, s-maxage=300");
  return { articles, sources: FEEDS.map(({ source, url }) => ({ source, url })), publishingEnabled: Boolean(kv) };
});
