export interface Env {
  NEWS_KV: KVNamespace;
  AI: Ai;
}

type Feed = { name: string; category: string; url: string };
type Story = { title: string; summary: string; url: string; publishedAt: string; image?: string; source: string; category: string };
type Draft = { title: string; summary: string; body: string; category: string };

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
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ").trim();
}
function tag(xml: string, name: string) {
  const match = xml.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">", "i"));
  return match?.[1] ? decode(match[1]) : "";
}
function linkOf(xml: string) {
  const link = tag(xml, "link");
  return /^https?:\/\//i.test(link) ? link : xml.match(/<link\b[^>]*href=["']([^"']+)["']/i)?.[1] ?? "";
}
function imageOf(xml: string) {
  return xml.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*url=["']([^"']+)["']/i)?.[1];
}
async function readFeed(feed: Feed): Promise<Story[]> {
  try {
    const res = await fetch(feed.url, { headers: { "User-Agent": "MILYONCHU newsroom/1.0", Accept: "application/rss+xml, application/atom+xml, application/xml" }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
    return items.slice(0, 12).flatMap((item): Story[] => {
      const title = tag(item, "title");
      const url = linkOf(item);
      const rawDate = tag(item, "pubDate") || tag(item, "published") || tag(item, "updated") || tag(item, "dc:date");
      const parsed = Date.parse(rawDate);
      const summary = tag(item, "description") || tag(item, "summary") || tag(item, "content:encoded");
      if (!title || !summary || !/^https?:\/\//i.test(url)) return [];
      return [{ title, summary: summary.slice(0, 2600), url, publishedAt: Number.isNaN(parsed) ? new Date().toISOString() : new Date(parsed).toISOString(), source: feed.name, category: feed.category, ...(imageOf(item) ? { image: imageOf(item) } : {}) }];
    });
  } catch { return []; }
}
async function hash(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function slugify(value: string) {
  const map: Record<string, string> = { ə:"e", ı:"i", ö:"o", ü:"u", ş:"s", ç:"c", ğ:"g" };
  return value.toLocaleLowerCase("az").replace(/[əıöüşçğ]/g, (c) => map[c] ?? c).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 72) || "xeber";
}
function parseDraft(raw: string): Draft | null {
  try {
    const clean = raw.replace(/^\uFEFF/, "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
    const data = JSON.parse(clean) as Partial<Draft>;
    if (typeof data.title !== "string" || typeof data.summary !== "string" || typeof data.body !== "string") return null;
    if (data.title.length < 12 || data.body.length < 500 || data.body.length > 8000) return null;
    return { title: data.title.slice(0, 180), summary: data.summary.slice(0, 500), body: data.body, category: typeof data.category === "string" ? data.category.slice(0, 80) : "Texnologiya" };
  } catch { return null; }
}
async function generate(env: Env, story: Story): Promise<Draft | null> {
  const result = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
    messages: [
      { role: "system", content: "Sən MILYONCHU adlı Azərbaycan dilli maliyyə və texnologiya nəşrinin redaktorusan. Yalnız verilmiş RSS məlumatındakı yoxlanıla bilən faktlardan istifadə et. Heç bir rəqəm, sitat, səbəb, proqnoz, şəxs və ya hadisə uydurma. Mənbə xülasəsi yetərsizdirsə, JSON əvəzinə yalnız INSUFFICIENT yaz. Məqaləni Azərbaycan dilində öz sözlərinlə yaz, mənbə mətnini tərcümə edib köçürmə. Mətndə fakt, kontekst və oxucu üçün əhəmiyyəti ayır. İnvestisiya tövsiyəsi vermə. category sahəsi yalnız bu dəyərlərdən biri olmalıdır: Maliyyə və bazarlar, Süni intellekt, Texnologiya və çiplər, Enerji və infrastruktur, Daşınmaz əmlak, Elm və kosmos. Cavabı yalnız JSON qaytar: {title,summary,body,category}. body 3-5 qısa abzas, təxminən 250-400 söz; sonda ayrıca 'Qeyd: Bu material məlumatlandırma məqsədi daşıyır və investisiya məsləhəti deyil.' cümləsi olsun." },
      { role: "user", content: JSON.stringify({ source: story.source, sourceCategory: story.category, sourceTitle: story.title, sourceSummary: story.summary, publishedAt: story.publishedAt }) },
    ],
    response_format: { type: "json_object" },
    temperature: 0.25,
    max_tokens: 1200,
  }) as { response?: string };
  const text = result?.response ?? "";
  if (!text || text.trim().startsWith("INSUFFICIENT")) return null;
  return parseDraft(text);
}
async function publishBatch(env: Env) {
  const lists = await Promise.all(FEEDS.map(readFeed));
  const stories = lists.flat().sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  let published = 0;
  for (const story of stories) {
    if (published >= 3) break;
    const sourceHash = await hash(story.url);
    if (await env.NEWS_KV.get("source:" + sourceHash)) continue;
    const draft = await generate(env, story);
    if (!draft) continue;
    const id = slugify(draft.title) + "-" + sourceHash.slice(0, 8);
    const article = {
      id, title: draft.title, summary: draft.summary, body: draft.body,
      url: story.url, source: "MILYONCHU AI Desk", sourceName: story.source,
      category: draft.category || story.category, image: story.image || "",
      author: "MILYONCHU Redaksi", publishedAt: new Date().toISOString(),
      originalPublishedAt: story.publishedAt, language: "az",
    };
    await env.NEWS_KV.put("article:" + id, JSON.stringify(article));
    await env.NEWS_KV.put("source:" + sourceHash, id);
    published++;
  }
  await env.NEWS_KV.put("newsroom:last-run", JSON.stringify({ at: new Date().toISOString(), published, checked: stories.length }));
  return { published, checked: stories.length };
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(publishBatch(env));
  },
  async fetch(request: Request, env: Env) {
    if (request.method !== "POST") return new Response("MILYONCHU newsroom scheduler is active.", { headers: { "content-type": "text/plain; charset=utf-8" } });
    if (!env.NEWS_CRON_TOKEN) return new Response("NEWS_CRON_TOKEN is not configured.", { status: 503 });
    const supplied = request.headers.get("Authorization")?.replace(/^Bearer\\s+/i, "");
    if (!supplied || supplied !== env.NEWS_CRON_TOKEN) return new Response("Unauthorized", { status: 401 });
    const result = await publishBatch(env);
    return Response.json(result);
  },
};
