type VercelRequest = {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
};
type VercelResponse = {
  status: (code: number) => VercelResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};
type Feed = { name: string; category: string; url: string };
type Article = {
  id: string; title: string; summary: string; url: string; source: string;
  category: string; publishedAt: string; image?: string; author: string;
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

function clean(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([\\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ").trim();
}
function tag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match?.[1] ? clean(match[1]) : "";
}
function link(xml: string) {
  const value = tag(xml, "link");
  return /^https?:\/\//i.test(value) ? value : xml.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1] ?? "";
}
function slug(value: string) {
  const map: Record<string, string> = { ə:"e", ı:"i", ö:"o", ü:"u", ş:"s", ç:"c", ğ:"g" };
  return value.toLocaleLowerCase("az").replace(/[əıöüşçğ]/g, c => map[c] ?? c)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 55) || "news";
}
async function fetchFeed(feed: Feed): Promise<Article[]> {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "MILYONCHU-Newsroom/1.0", Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    const contentType = response.headers.get("content-type") ?? "";
    const charset = contentType.match(/charset=([^;\\s]+)/i)?.[1]?.replace(/["']/g, "") || "utf-8";
    const bytes = await response.arrayBuffer();
    let xml: string;
    try { xml = new TextDecoder(charset).decode(bytes); }
    catch { xml = new TextDecoder("utf-8").decode(bytes); }
    const items = xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    return items.slice(0, 12).flatMap((item, index): Article[] => {
      const title = tag(item, "title");
      const url = link(item);
      const summary = tag(item, "description") || tag(item, "summary") || tag(item, "content:encoded");
      const rawDate = tag(item, "pubDate") || tag(item, "published") || tag(item, "updated");
      const parsed = Date.parse(rawDate);
      if (!title || !url || !summary || !/^https?:\/\//i.test(url)) return [];
      const image = item.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["']/i)?.[1];
      return [{
        id: slug(title) + "-" + index + "-" + slug(feed.name),
        title: title.slice(0, 180), summary: summary.slice(0, 420), url,
        source: feed.name, category: feed.category,
        publishedAt: Number.isNaN(parsed) ? new Date().toISOString() : new Date(parsed).toISOString(),
        ...(image ? { image } : {}), author: feed.name,
      }];
    });
  } catch { return []; }
}


function decodeEntities(value: string) {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
async function translateText(value: string, target: string): Promise<string> {
  if (!value || target === "en") return value;
  try {
    const endpoint = new URL("https://translate.googleapis.com/translate_a/single");
    endpoint.searchParams.set("client", "gtx");
    endpoint.searchParams.set("sl", "auto");
    endpoint.searchParams.set("tl", target);
    endpoint.searchParams.set("dt", "t");
    endpoint.searchParams.set("q", value.slice(0, 1200));
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(6500) });
    if (!response.ok) return value;
    const data = await response.json() as unknown as unknown[][];
    const segments = data[0] as unknown[][];
    const translated = segments.map((part) => typeof part[0] === "string" ? part[0] : "").join("");
    return translated || value;
  } catch { return value; }
}
const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  "Maliyyə və bazarlar": { az: "Maliyyə və bazarlar", en: "Finance & markets", ru: "Финансы и рынки" },
  "Texnologiya və çiplər": { az: "Texnologiya və çiplər", en: "Technology & chips", ru: "Технологии и микросхемы" },
  "Daşınmaz əmlak": { az: "Daşınmaz əmlak", en: "Real estate", ru: "Недвижимость" },
  "Enerji və infrastruktur": { az: "Enerji və infrastruktur", en: "Energy & infrastructure", ru: "Энергетика и инфраструктура" },
  "Süni intellekt": { az: "Süni intellekt", en: "Artificial intelligence", ru: "Искусственный интеллект" },
  "Elm və kosmos": { az: "Elm və kosmos", en: "Science & space", ru: "Наука и космос" },
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  const feeds = await Promise.all(FEEDS.map(fetchFeed));
  const articles = feeds.flat().sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const rawLanguage = Array.isArray(req.query?.lang) ? req.query?.lang[0] : req.query?.lang;
  const target = rawLanguage === "en" || rawLanguage === "ru" ? rawLanguage : "az";
  const localized = await Promise.all(articles.slice(0, 50).map(async (article) => ({
    ...article,
    title: await translateText(article.title, target),
    summary: await translateText(article.summary, target),
    category: CATEGORY_LABELS[article.category]?.[target] ?? article.category,
  })));
  const rawLimit = Array.isArray(req.query?.limit) ? req.query?.limit[0] : req.query?.limit;
  const limit = Math.max(1, Math.min(50, Number(rawLimit) || 40));
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=120");
  res.status(200).json({
    articles: localized.slice(0, limit),
    publishingEnabled: false,
    autoPublishingConfigured: false,
    newsroomMode: "live-rss",
    lastRun: null,
    refreshedAt: new Date().toISOString(),
  });
}
