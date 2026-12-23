export interface Env {
  NEWS_KV: KVNamespace;
}

type Feed = { name: string; category: string; url: string };
type Story = { title: string; summary: string; url: string; publishedAt: string; image?: string; source: string; category: string };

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

function decode(value: string) {
  return value.replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/<[^>]+>/g, " ")
    .replace(/\\s+/g, " ").trim();
}
function tag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match?.[1] ? decode(match[1]) : "";
}
function linkOf(xml: string) {
  const link = tag(xml, "link");
  return /^https?:\\/\\//i.test(link) ? link : xml.match(/<link\\b[^>]*href=["']([^"']+)["']/i)?.[1] ?? "";
}
function imageOf(xml: string) {
  return xml.match(/<(?:media:content|media:thumbnail|enclosure)\\b[^>]*url=["']([^"']+)["']/i)?.[1];
}
async function readFeed(feed: Feed): Promise<Story[]> {
  try {
    const res = await fetch(feed.url, { headers: { "User-Agent": "MILYONCHU newsroom/1.0", Accept: "application/rss+xml, application/atom+xml, application/xml" }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<(?:item|entry)(?:\\s[^>]*)?>[\\s\\S]*?<\\/(?:item|entry)>/gi) ?? [];
    return items.slice(0, 15).flatMap((item): Story[] => {
      const title = tag(item, "title");
      const url = linkOf(item);
      const rawDate = tag(item, "pubDate") || tag(item, "published") || tag(item, "updated") || tag(item, "dc:date");
      const parsed = Date.parse(rawDate);
      const summary = tag(item, "description") || tag(item, "summary") || tag(item, "content:encoded");
      if (!title || !summary || !/^https?:\\/\\//i.test(url)) return [];
      return [{ title, summary: summary.slice(0, 900), url, publishedAt: Number.isNaN(parsed) ? new Date().toISOString() : new Date(parsed).toISOString(), source: feed.name, category: feed.category, ...(imageOf(item) ? { image: imageOf(item) } : {}) }];
    });
  } catch { return []; }
}
async function hash(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function slugify(value: string) {
  const map: Record<string, string> = { ə:"e", ı:"i", ö:"o", ü:"u", ş:"s", ç:"c", ğ:"g" };
  return value.toLocaleLowerCase("az").replace(/[əıöüşçğ]/g, (c) => map[c] ?? c).normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 72) || "xeber";
}
function makeArticle(story: Story, id: string) {
  const excerpt = story.summary.replace(/\\s+/g, " ").trim().slice(0, 900);
  const body = [
    "Bu xəbər açıq RSS lentindən avtomatik götürülüb. Aşağıdakı mətn ilkin mənbənin təqdim etdiyi qısa açıqlamadır; MILYONCHU tərəfindən müstəqil araşdırma və ya tərcümə kimi təqdim edilmir.",
    "Mənbənin xülasəsi:",
    excerpt,
    "Məlumatın tam konteksti, yenilənmələr və əlavə detallar üçün ilkin mənbəyə keçin."
  ].join("\\n\\n");
  return {
    id, title: story.title.slice(0, 180), summary: excerpt.slice(0, 420), body,
    url: story.url, source: "RSS xəbər lenti", sourceName: story.source,
    category: story.category, image: story.image || "",
    author: "MILYONCHU Xəbər lenti", publishedAt: new Date().toISOString(),
    originalPublishedAt: story.publishedAt, language: "source",
    contentType: "rss-summary",
  };
}
async function publishBatch(env: Env) {
  const lists = await Promise.all(FEEDS.map(readFeed));
  const stories = lists.flat().sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  let published = 0;
  let skipped = 0;
  for (const story of stories) {
    if (published >= 5) break;
    const sourceHash = await hash(story.url);
    if (await env.NEWS_KV.get("source:" + sourceHash)) { skipped++; continue; }
    const id = slugify(story.title) + "-" + sourceHash.slice(0, 8);
    const article = makeArticle(story, id);
    await env.NEWS_KV.put("article:" + id, JSON.stringify(article));
    await env.NEWS_KV.put("source:" + sourceHash, id);
    published++;
  }
  const status = { at: new Date().toISOString(), published, checked: stories.length, skipped, mode: "rss-no-ai" };
  await env.NEWS_KV.put("newsroom:last-run", JSON.stringify(status));
  return status;
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(publishBatch(env));
  },
  async fetch(request: Request, env: Env) {
    if (request.method !== "POST") return new Response("MILYONCHU RSS newsroom is active.", { headers: { "content-type": "text/plain; charset=utf-8" } });
    const result = await publishBatch(env);
    return Response.json(result);
  },
};
