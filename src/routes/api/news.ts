import { createFileRoute } from "@tanstack/react-router";

type Feed = { name: string; category: string; url: string };
type Article = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  category: string;
  publishedAt: string;
  image?: string;
  author: string;
};

const FEEDS: Feed[] = [
  { name: "CNBC Business", category: "Maliyyə və bazarlar", url: "https://www.cnbc.com/id/10001147/device/rss/rss.html" },
  { name: "CNBC Investing", category: "Maliyyə və bazarlar", url: "https://www.cnbc.com/id/15839069/device/rss/rss.html" },
  { name: "CNBC Technology", category: "Texnologiya və çiplər", url: "https://www.cnbc.com/id/19854910/device/rss/rss.html" },
  { name: "CNBC Real Estate", category: "Daşınmaz əmlak", url: "https://www.cnbc.com/id/10000115/device/rss/rss.html" },
  { name: "CNBC Energy", category: "Enerji və infrastruktur", url: "https://www.cnbc.com/id/19836768/device/rss/rss.html" },
  { name: "Google AI", category: "Süni intellekt", url: "https://blog.google/technology/ai/rss/" },
  { name: "NVIDIA Newsroom", category: "Texnologiya və çiplər", url: "https://nvidianews.nvidia.com/rss.xml" },
  { name: "MIT Technology Review", category: "Elm və kosmos", url: "https://www.technologyreview.com/feed/" },
];

function cleanXml(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ").trim();
}
function readTag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match?.[1] ? cleanXml(match[1]) : "";
}
function readLink(xml: string) {
  const value = readTag(xml, "link");
  if (/^https?:\/\//i.test(value)) return value;
  return xml.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1] ?? "";
}
function slug(value: string) {
  const map: Record<string, string> = { ə:"e", ı:"i", ö:"o", ü:"u", ş:"s", ç:"c", ğ:"g" };
  return value.toLocaleLowerCase("az").replace(/[əıöüşçğ]/g, c => map[c] ?? c)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 55) || "news";
}
async function readFeed(feed: Feed): Promise<Article[]> {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "MILYONCHU-Newsroom/1.0", Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    const xml = await response.text();
    const items = xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    return items.slice(0, 12).flatMap((item, index): Article[] => {
      const title = readTag(item, "title");
      const url = readLink(item);
      const summary = readTag(item, "description") || readTag(item, "summary") || readTag(item, "content:encoded");
      const rawDate = readTag(item, "pubDate") || readTag(item, "published") || readTag(item, "updated");
      const parsedDate = Date.parse(rawDate);
      if (!title || !url || !summary || !/^https?:\/\//i.test(url)) return [];
      const image = item.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["']/i)?.[1];
      return [{
        id: slug(title) + "-" + index + "-" + slug(feed.name),
        title: title.slice(0, 180),
        summary: summary.slice(0, 420),
        url,
        source: feed.name,
        category: feed.category,
        publishedAt: Number.isNaN(parsedDate) ? new Date().toISOString() : new Date(parsedDate).toISOString(),
        ...(image ? { image } : {}),
        author: feed.name,
      }];
    });
  } catch {
    return [];
  }
}

export const Route = createFileRoute("/api/news")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const results = await Promise.all(FEEDS.map(readFeed));
        const articles = results.flat().sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
        const url = new URL(request.url);
        const requestedLimit = Number(url.searchParams.get("limit")) || 40;
        const limit = Math.max(1, Math.min(50, requestedLimit));
        return Response.json({
          articles: articles.slice(0, limit),
          publishingEnabled: false,
          autoPublishingConfigured: false,
          newsroomMode: "live-rss",
          lastRun: null,
          refreshedAt: new Date().toISOString(),
        }, {
          headers: { "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120" },
        });
      },
    },
  },
});
