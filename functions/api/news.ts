type Feed = { name: string; category: string; url: string };
type Article = {
  id: string; title: string; summary: string; url: string; source: string;
  category: string; publishedAt: string; image?: string; author: string;
};

const FEEDS: Feed[] = [
  { name: "Google News · Finance", category: "Maliyyə və bazarlar", url: "https://news.google.com/rss/search?q=finance%20stock%20markets%20business&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · AI", category: "Süni intellekt", url: "https://news.google.com/rss/search?q=artificial%20intelligence%20AI&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Technology", category: "Texnologiya və çiplər", url: "https://news.google.com/rss/search?q=semiconductors%20technology%20chips&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Energy", category: "Enerji və infrastruktur", url: "https://news.google.com/rss/search?q=energy%20infrastructure%20data%20centers&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Real Estate", category: "Daşınmaz əmlak", url: "https://news.google.com/rss/search?q=real%20estate%20housing%20property&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Science", category: "Elm və kosmos", url: "https://news.google.com/rss/search?q=science%20space%20research&hl=en-US&gl=US&ceid=US:en" },
  { name: "CNBC Business", category: "Maliyyə və bazarlar", url: "https://www.cnbc.com/id/10001147/device/rss/rss.html" },
  { name: "NVIDIA Newsroom", category: "Texnologiya və çiplər", url: "https://nvidianews.nvidia.com/rss.xml" },
  { name: "MIT Technology Review", category: "Elm və kosmos", url: "https://www.technologyreview.com/feed/" },
];

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function tag(xml: string, name: string): string {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match?.[1] ? decode(match[1]) : "";
}
function getUrl(item: string): string {
  const textLink = tag(item, "link");
  if (/^https?:\/\//i.test(textLink)) return textLink;
  const href = item.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1];
  if (href) return href;
  return item.match(/<guid\b[^>]*>([\s\S]*?)<\/guid>/i)?.[1]?.trim() ?? "";
}
function slug(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "news";
}
async function readFeed(feed: Feed): Promise<{ articles: Article[]; status: string; error?: string }> {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "Mozilla/5.0 MILYONCHU-Newsroom/1.0", "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return { articles: [], status: "http-error", error: `HTTP ${response.status}` };
    const xml = await response.text();
    const items = xml.match(/<(item|entry)(?:\\s[^>]*)?>[\\s\\S]*?<\\/\\1>/gi) ?? [];
    const articles = items.slice(0, 15).flatMap((item, index): Article[] => {
      const title = tag(item, "title");
      const url = getUrl(item);
      if (!title || !/^https?:\\/\\//i.test(url)) return [];
      const summary = tag(item, "description") || tag(item, "summary") || tag(item, "content:encoded");
      const date = tag(item, "pubDate") || tag(item, "published") || tag(item, "updated");
      const parsed = Date.parse(date);
      const image = item.match(/<(?:media:content|media:thumbnail|enclosure)\\b[^>]*url=["']([^"']+)["']/i)?.[1];
      return [{
        id: slug(title) + "-" + index + "-" + slug(feed.name),
        title: title.replace(/\\s+-\\s+[^-]+$/, "").slice(0, 180),
        summary: summary.slice(0, 400), url, source: feed.name, category: feed.category,
        publishedAt: Number.isNaN(parsed) ? new Date().toISOString() : new Date(parsed).toISOString(),
        ...(image ? { image } : {}), author: feed.name,
      }];
    });
    return { articles, status: articles.length ? "ok" : "empty-feed" };
  } catch (error) {
    return { articles: [], status: "fetch-error", error: error instanceof Error ? error.message : String(error) };
  }
}
export const onRequestGet = async ({ request }: { request: Request }) => {
  const results = await Promise.all(FEEDS.map(readFeed));
  const diagnostics = results.map((result, index) => ({
    source: FEEDS[index].name, status: result.status, articles: result.articles.length,
    ...(result.error ? { error: result.error } : {}),
  }));
  const seen = new Set<string>();
  const articles = results.flatMap((result) => result.articles).filter((article) => {
    const key = article.url.split("?")[0].replace(/\/$/, "").toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const params = new URL(request.url).searchParams;
  const limit = Math.max(1, Math.min(50, Number(params.get("limit")) || 40));
  return Response.json({
    articles: articles.slice(0, limit), publishingEnabled: false,
    autoPublishingConfigured: false, newsroomMode: "cloudflare-pages-rss",
    sourcesChecked: FEEDS.length, articlesFound: articles.length, diagnostics,
    refreshedAt: new Date().toISOString(),
  }, {
    headers: { "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=120" },
  });
};
