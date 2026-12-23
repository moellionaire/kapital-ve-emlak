import { defineEventHandler, readBody, getHeader, setResponseStatus } from "h3";

type ArticleInput = { title?: string; summary?: string; body?: string; url?: string; category?: string; image?: string; author?: string };
type KvEnv = { NEWS_KV?: { put: (key: string, value: string, options?: { expirationTtl?: number }) => Promise<void> } };

export default defineEventHandler(async (event) => {
  const env = (event.req as unknown as { runtime?: { cloudflare?: { env?: KvEnv & { NEWS_ADMIN_TOKEN?: string } } } }).runtime?.cloudflare?.env;
  const expected = env?.NEWS_ADMIN_TOKEN;
  const supplied = getHeader(event, "authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !supplied || supplied !== expected) {
    setResponseStatus(event, expected ? 401 : 503);
    return { error: expected ? "Unauthorized" : "Publishing is not configured. Set NEWS_ADMIN_TOKEN in Cloudflare." };
  }
  if (!env?.NEWS_KV) {
    setResponseStatus(event, 503);
    return { error: "NEWS_KV storage binding is not configured in Cloudflare Pages." };
  }
  const body = await readBody<ArticleInput>(event);
  const title = String(body?.title ?? "").trim();
  const summary = String(body?.summary ?? "").trim();
  const articleBody = String(body?.body ?? "").trim();
  const url = String(body?.url ?? "").trim();
  const category = String(body?.category ?? "Analysis").trim();
  if (title.length < 8 || title.length > 180 || articleBody.length < 50 || articleBody.length > 30000) {
    setResponseStatus(event, 400);
    return { error: "Title must be 8–180 characters and article body 50–30,000 characters." };
  }
  if (url && !/^https:\/\//i.test(url)) {
    setResponseStatus(event, 400);
    return { error: "Source URL must use HTTPS." };
  }
  const id = `article-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  const article = { id, title, summary: summary.slice(0, 500), body: articleBody, url, category, image: String(body?.image ?? "").trim(), author: String(body?.author ?? "MILYONCHU"), source: "MILYONCHU Editorial", publishedAt: new Date().toISOString() };
  await env.NEWS_KV.put(`article:${id}`, JSON.stringify(article));
  return { ok: true, article };
});
