import { defineEventHandler, getQuery, setHeader } from "h3";

type Article = { id: string; title: string; summary: string; url: string; source: string; category: string; publishedAt: string; image?: string; author?: string };
type Feed = { source: string; category: string; url: string };
type KvEnv = { NEWS_KV?: { list: (options?: { prefix?: string; limit?: number }) => Promise<{ keys: Array<{ name: string }> }>; get: (key: string) => Promise<string | null> } };

const FEEDS: Feed[] = [
  { source: "CNBC · Top News", category: "Finance & markets", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html" },
  { source: "CNBC · Business", category: "Finance & markets", url: "https://www.cnbc.com/id/10001147/device/rss/rss.html" },
  { source: "CNBC · Investing", category: "Finance & markets", url: "https://www.cnbc.com/id/15839069/device/rss/rss.html" },
  { source: "CNBC · Technology", category: "Technology & chips", url: "https://www.cnbc.com/id/19854910/device/rss/rss.html" },
  { source: "CNBC · Real Estate", category: "Real estate", url: "https://www.cnbc.com/id/10000115/device/rss/rss.html" },
  { source: "CNBC · Energy", category: "Energy & infrastructure", url: "https://www.cnbc.com/id/19836768/device/rss/rss.html" },
  { source: "MIT Technology Review", category: "Science & space", url: "https://www.technologyreview.com/feed/" },
  { source: "Google AI", category: "Artificial intelligence", url: "https://blog.google/technology/ai/rss/" },
  { source: "NVIDIA Newsroom", category: "Technology & chips", url: "https://nvidianews.nvidia.com/rss.xml" },
];

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function field(xml: string, tag: string) {
  const match = xml.match(new RegExp("<" + tag + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + tag + ">", "i"));
  return match?.[1] ? decodeXml(match[1]) : "";
}
function itemLink(xml: string) {
  const plain = field(xml, "link");
  if (plain.startsWith("http")) return plain;
  return xml.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/i)?.[1] ?? "";
}
function itemImage(xml: string) {
  return xml.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["'][^>]*>/i)?.[1];
}
async function readFeed(feed: Feed): Promise<Article[]> {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "MILYONCHU Newsroom/1.0", "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return [];
    const xml = await response.text();
    const chunks = xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    return chunks.slice(0, 20).flatMap((chunk): Article[] => {
      const title = field(chunk, "title");
      const url = itemLink(chunk);
      if (!title || !/^https?:\/\//i.test(url)) return [];
      const date = field(chunk, "pubDate") || field(chunk, "published") || field(chunk, "updated") || field(chunk, "dc:date");
      const parsedDate = Date.parse(date);
      const summary = field(chunk, "description") || field(chunk, "summary") || field(chunk, "content:encoded");
      const image = itemImage(chunk);
      const id = "feed-" + encodeURIComponent(url).slice(-90);
      return [{
        id, title, summary: summary.slice(0, 420), url, source: feed.source, category: feed.category,
        publishedAt: Number.isNaN(parsedDate) ? "" : new Date(parsedDate).toISOString(),
        ...(image && /^https?:\/\//i.test(image) ? { image } : {}),
      }];
    });
  } catch {
    return [];
  }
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
        return values.flatMap((value) => {
          try { return value ? [JSON.parse(value) as Article] : []; } catch { return []; }
        });
      } catch { return []; }
    })(),
  ]);
  const limit = Math.max(1, Math.min(50, Number(getQuery(event).limit) || 40));
  const seen = new Set<string>();
  const articles = [...published, ...feedLists.flat()]
    .filter((article) => {
      const key = article.url || article.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0))
    .slice(0, limit);
  setHeader(event, "Cache-Control", "public, max-age=60, s-maxage=180, stale-while-revalidate=300");
  return {
    articles,
    sources: FEEDS.map(({ source, category, url }) => ({ source, category, url })),
    publishingEnabled: Boolean(kv),
    refreshedAt: new Date().toISOString(),
  };
});
