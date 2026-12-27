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

function safeCodePoint(value: number): string {
  return Number.isInteger(value) && value >= 0 && value <= 0x10ffff && !(value >= 0xd800 && value <= 0xdfff)
    ? String.fromCodePoint(value)
    : "�";
}

function decode(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => safeCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => safeCodePoint(parseInt(n, 16)))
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
    if (xml.length > 1_500_000) return { articles: [], status: "feed-too-large", error: "Feed exceeded 1.5 MB." };
    const items = xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    const articles = items.slice(0, 15).flatMap((item, index): Article[] => {
      const title = tag(item, "title");
      const url = getUrl(item);
      if (!title || !/^https?:\/\//i.test(url)) return [];
      const summary = tag(item, "description") || tag(item, "summary") || tag(item, "content:encoded");
      const date = tag(item, "pubDate") || tag(item, "published") || tag(item, "updated");
      const parsed = Date.parse(date);
      const image = item.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["']/i)?.[1];
      return [{
        id: slug(title) + "-" + index + "-" + slug(feed.name),
        title: title.replace(/\s+-\s+[^-]+$/, "").slice(0, 180),
        summary: summary.slice(0, 400), url, source: feed.name, category: feed.category,
        publishedAt: Number.isNaN(parsed) ? "" : new Date(parsed).toISOString(),
        ...(image ? { image } : {}), author: feed.name,
      }];
    });
    return { articles, status: articles.length ? "ok" : "empty-feed" };
  } catch (error) {
    return { articles: [], status: "fetch-error", error: error instanceof Error ? error.message : String(error) };
  }
}

const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  "Maliyyə və bazarlar": { az: "Maliyyə və bazarlar", en: "Finance & markets", ru: "Финансы и рынки" },
  "Texnologiya və çiplər": { az: "Texnologiya və çiplər", en: "Technology & chips", ru: "Технологии и микросхемы" },
  "Daşınmaz əmlak": { az: "Daşınmaz əmlak", en: "Real estate", ru: "Недвижимость" },
  "Enerji və infrastruktur": { az: "Enerji və infrastruktur", en: "Energy & infrastructure", ru: "Энергетика и инфраструктура" },
  "Süni intellekt": { az: "Süni intellekt", en: "Artificial intelligence", ru: "Искусственный интеллект" },
  "Elm və kosmos": { az: "Elm və kosmos", en: "Science & space", ru: "Наука и космос" },
};

async function translateText(value: string, target: string): Promise<{ text: string; translated: boolean }> {
  if (!value) return { text: value, translated: true };
  try {
    const endpoint = new URL("https://translate.googleapis.com/translate_a/single");
    endpoint.searchParams.set("client", "gtx");
    endpoint.searchParams.set("sl", "auto");
    endpoint.searchParams.set("tl", target);
    endpoint.searchParams.set("dt", "t");
    endpoint.searchParams.set("q", value.slice(0, 1200));
    const response = await fetch(endpoint, {
      headers: { "User-Agent": "Mozilla/5.0 MILYONCHU-Newsroom/1.0" },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return { text: value, translated: false };
    const data = await response.json() as unknown[][];
    const segments = data[0] as unknown[][];
    const translated = segments.map((part) => typeof part[0] === "string" ? part[0] : "").join("");
    return translated ? { text: translated, translated: true } : { text: value, translated: false };
  } catch {
    return { text: value, translated: false };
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
  }).sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0));
  const params = new URL(request.url).searchParams;
  const requestedLanguage = params.get("lang") || "az";
  const target = requestedLanguage === "en" || requestedLanguage === "ru" ? requestedLanguage : "az";
  const limit = Math.max(1, Math.min(30, Number(params.get("limit")) || 30));
  // Translate only the visible page, keeping original publisher URLs and attribution intact.
  const page = articles.slice(0, limit);
  const localized: Array<Article & { language: string; translationStatus: string }> = [];
  for (let index = 0; index < page.length; index += 10) {
    const batch = page.slice(index, index + 10);
    localized.push(...await Promise.all(batch.map(async (article) => {
    const [title, summary] = await Promise.all([
      translateText(article.title, target),
      translateText(article.summary, target),
    ]);
    const translated = title.translated && summary.translated;
    return {
      ...article,
      title: title.text,
      summary: summary.text,
      category: CATEGORY_LABELS[article.category]?.[target] ?? article.category,
      language: target,
      translationStatus: translated ? "translated" : "source-language-fallback",
    };
    })));
  }
  const translationFallbacks = localized.filter((article) => article.translationStatus !== "translated").length;
  return Response.json({
    articles: localized, publishingEnabled: false,
    autoPublishingConfigured: false, newsroomMode: "cloudflare-pages-live-rss",
    sourcesChecked: FEEDS.length, articlesFound: articles.length, diagnostics,
    language: target, translationFallbacks,
    refreshedAt: new Date().toISOString(),
  }, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
      "Vary": "Accept-Language",
    },
  });
};
