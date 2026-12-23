import { defineEventHandler, getRouterParam, setResponseStatus } from "h3";

type KvEnv = { NEWS_KV?: { get: (key: string) => Promise<string | null> } };

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id") || "";
  if (!id || id.length > 180) {
    setResponseStatus(event, 400);
    return { error: "Invalid article id." };
  }
  const env = (event.req as unknown as { runtime?: { cloudflare?: { env?: KvEnv } } }).runtime?.cloudflare?.env;
  if (!env?.NEWS_KV) {
    setResponseStatus(event, 503);
    return { error: "News storage is not configured." };
  }
  const raw = await env.NEWS_KV.get("article:" + id);
  if (!raw) {
    setResponseStatus(event, 404);
    return { error: "Article not found." };
  }
  try {
    const article = JSON.parse(raw);
    setResponseStatus(event, 200);
    return { article };
  } catch {
    setResponseStatus(event, 500);
    return { error: "Article data is invalid." };
  }
});
