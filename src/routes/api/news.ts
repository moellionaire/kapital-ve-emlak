import { extractRssItems, safeCodePoint } from "@/lib/rss";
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
  // Google News RSS is used as a resilient live source when individual publisher feeds
  // block server-side requests or change their feed format.
  { name: "Google News · Finance", category: "Maliyyə və bazarlar", url: "https://news.google.com/rss/search?q=finance%20stock%20markets%20business&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · AI", category: "Süni intellekt", url: "https://news.google.com/rss/search?q=artificial%20intelligence%20AI&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Technology", category: "Texnologiya və çiplər", url: "https://news.google.com/rss/search?q=semiconductors%20technology%20chips&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Energy", category: "Enerji və infrastruktur", url: "https://news.google.com/rss/search?q=energy%20infrastructure%20data%20centers&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Real Estate", category: "Daşınmaz əmlak", url: "https://news.google.com/rss/search?q=real%20estate%20housing%20property&hl=en-US&gl=US&ceid=US:en" },
  { name: "Google News · Science", category: "Elm və kosmos", url: "https://news.google.com/rss/search?q=science%20space%20research&hl=en-US&gl=US&ceid=US:en" },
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
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, n) => safeCodePoint(Number(n))).replace(/&#x([\da-f]+);/gi, (_, n) => safeCodePoint(parseInt(n, 16))).replace(/<[^>]+>/g, " ")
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
async function readFeed(feed: Feed): Promise<{ articles: Article[]; status: string; error?: string }> {
  try {
    const response = await fetch(feed.url, {
      headers: { "User-Agent": "MILYONCHU-Newsroom/1.0", Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { articles: [], status: "http-error", error: `HTTP ${response.status}` };
    const contentType = response.headers.get("content-type") ?? "";
    const charset = contentType.match(/charset=([^;\s]+)/i)?.[1]?.replace(/["']/g, "") || "utf-8";
    const bytes = await response.arrayBuffer();
    let xml: string;
    try { xml = new TextDecoder(charset).decode(bytes); }
    catch { xml = new TextDecoder("utf-8").decode(bytes); }
    const items = extractRssItems(xml);
    const articles = items.slice(0, 12).flatMap((item, index): Article[] => {
      const title = readTag(item, "title");
      const url = readLink(item);
      const summary = readTag(item, "description") || readTag(item, "summary") || readTag(item, "content:encoded");
      const rawDate = readTag(item, "pubDate") || readTag(item, "published") || readTag(item, "updated");
      const parsedDate = Date.parse(rawDate);
      if (!title || !url || !/^https?:\/\//i.test(url)) return [];
      const image = item.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["']/i)?.[1];
      return [{
        id: slug(title) + "-" + index + "-" + slug(feed.name),
        title: title.slice(0, 180),
        summary: summary.slice(0, 420),
        url,
        source: feed.name,
        category: feed.category,
        publishedAt: Number.isNaN(parsedDate) ? "" : new Date(parsedDate).toISOString(),
        ...(image ? { image } : {}),
        author: feed.name,
      }];
    });
    return { articles, status: articles.length ? "ok" : "empty-feed" };
  } catch (error) {
    return { articles: [], status: "fetch-error", error: error instanceof Error ? error.message : String(error) };
  }
}


function decodeEntities(value: string) {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => safeCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => safeCodePoint(parseInt(n, 16)));
}
async function translateText(value: string, target: string): Promise<{ text: string; translated: boolean }> {
  if (!value.trim()) return { text: value, translated: true };
  // Google's free web endpoint is undocumented and can rate-limit. Try its
  // alternate client identifier before falling back to the source text.
  for (const client of ["gtx", "dict-chrome-ex"]) {
    try {
      const endpoint = new URL("https://translate.googleapis.com/translate_a/single");
      endpoint.searchParams.set("client", client);
      endpoint.searchParams.set("sl", "auto");
      endpoint.searchParams.set("tl", target);
      endpoint.searchParams.set("dt", "t");
      endpoint.searchParams.set("q", value.slice(0, 1200));
      const response = await fetch(endpoint, {
        headers: { "Accept": "application/json,text/plain,*/*", "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) continue;
      const data = await response.json() as unknown[][];
      const segments = data[0] as unknown[][];
      if (!Array.isArray(segments)) continue;
      const translated = segments.map((part) => Array.isArray(part) && typeof part[0] === "string" ? part[0] : "").join("").trim();
      if (translated) return { text: translated, translated: true };
    } catch {
      // Try the alternate Google client, then report a visible fallback.
    }
  }
  return { text: value, translated: false };
}
const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  "Maliyyə və bazarlar": { az: "Maliyyə və bazarlar", en: "Finance & markets", ru: "Финансы и рынки" },
  "Texnologiya və çiplər": { az: "Texnologiya və çiplər", en: "Technology & chips", ru: "Технологии и микросхемы" },
  "Daşınmaz əmlak": { az: "Daşınmaz əmlak", en: "Real estate", ru: "Недвижимость" },
  "Enerji və infrastruktur": { az: "Enerji və infrastruktur", en: "Energy & infrastructure", ru: "Энергетика и инфраструктура" },
  "Süni intellekt": { az: "Süni intellekt", en: "Artificial intelligence", ru: "Искусственный интеллект" },
  "Elm və kosmos": { az: "Elm və kosmos", en: "Science & space", ru: "Наука и космос" },
};

export const Route = createFileRoute("/api/news")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const results = await Promise.all(FEEDS.map(readFeed));
        const diagnostics = results.map((result, index) => ({
          source: FEEDS[index]?.name ?? "Unknown",
          status: result.status,
          articles: result.articles.length,
          ...(result.error ? { error: result.error } : {}),
        }));
        const seen = new Set<string>();
        const articles = results.flatMap((result) => result.articles)
          .filter((article) => {
            const key = (article.url.split("?")[0] ?? article.url).replace(/\/$/, "").toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          })
          .sort((a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0));
        const language = new URL(request.url).searchParams.get("lang") || "az";
        const target = language === "en" || language === "ru" ? language : "az";
        const url = new URL(request.url);
        const requestedLimit = Number(url.searchParams.get("limit")) || 40;
        const limit = Math.max(1, Math.min(30, requestedLimit));
        const page = articles.slice(0, limit);
        // Translate title and summary independently: a long combined string can
        // cause Google to drop separators or return only one translated segment.
        const localized: Array<Article & { language: string; translationStatus: string }> = [];
        for (let index = 0; index < page.length; index += 10) {
          const batch = page.slice(index, index + 10);
          localized.push(...await Promise.all(batch.map(async (article) => {
          const [title, summary] = await Promise.all([
            translateText(article.title, target),
            translateText(article.summary, target),
          ]);
          const translated = title.translated && (!article.summary || summary.translated);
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
          articles: localized,
          sourcesChecked: FEEDS.length,
          articlesFound: articles.length,
          diagnostics,
          language: target,
          translationFallbacks,
          publishingEnabled: false,
          autoPublishingConfigured: false,
          newsroomMode: "live-rss",
          lastRun: null,
          refreshedAt: new Date().toISOString(),
        }, {
          headers: { "Cache-Control": "no-store, no-cache, must-revalidate", "CDN-Cache-Control": "no-store" },
        });
      },
    },
  },
});
