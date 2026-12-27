import { createFileRoute } from "@tanstack/react-router";
import { TOPICS } from "@/content";
import type { Topic } from "@/content/types";

const SKIP_KEYS = new Set(["id","path","image","url","formula","name","ticker","number","kind","t","widget","type"]);
async function translate(value: string, target: "en" | "ru"): Promise<string> {
  if (!value.trim() || value.length < 2) return value;
  try {
    const endpoint = new URL("https://translate.googleapis.com/translate_a/single");
    endpoint.searchParams.set("client","gtx");
    endpoint.searchParams.set("sl","auto");
    endpoint.searchParams.set("tl",target);
    endpoint.searchParams.set("dt","t");
    endpoint.searchParams.set("q",value.slice(0,900));
    const response = await fetch(endpoint,{signal:AbortSignal.timeout(7000)});
    if (!response.ok) return value;
    const data = await response.json() as unknown[][];
    const segments = data[0] as unknown[][];
    const result = segments.map((part)=>typeof part[0]==="string"?part[0]:"").join("");
    return result || value;
  } catch { return value; }
}
async function localizeTree(value: unknown, target: "en"|"ru", parentKey="", budget:{count:number}={count:0}): Promise<unknown> {
  if (typeof value==="string") {
    if (SKIP_KEYS.has(parentKey) || /^https?:\/\//i.test(value) || /^[A-Z0-9._/-]{1,14}$/.test(value) || /^\d+(\.\d+)?%?$/.test(value)) return value;
    if (budget.count >= 80) return value;
    budget.count += 1;
    return translate(value,target);
  }
  if (Array.isArray(value)) {
    const output: unknown[] = [];
    for (let index = 0; index < value.length; index += 16) {
      output.push(...await Promise.all(value.slice(index, index + 16).map(item => localizeTree(item, target, parentKey, budget))));
    }
    return output;
  }
  if (value && typeof value==="object") {
    const sourceEntries = Object.entries(value as Record<string, unknown>);
    const entries: Array<[string, unknown]> = [];
    for (let index = 0; index < sourceEntries.length; index += 16) {
      const batch = sourceEntries.slice(index, index + 16);
      entries.push(...await Promise.all(batch.map(async ([key, item]) => [
        key,
        await localizeTree(item, target, key, budget),
      ] as [string, unknown])));
    }
    return Object.fromEntries(entries);
  }
  return value;
}
export const Route = createFileRoute("/api/localize")({
  server:{handlers:{GET:async({request})=>{
    const url=new URL(request.url);
    const path=url.searchParams.get("path");
    const lang=url.searchParams.get("lang");
    if ((lang!=="en"&&lang!=="ru") || !path) return Response.json({error:"Unsupported language or missing path"},{status:400});
    const topic=TOPICS.find(item=>item.path===path) as Topic|undefined;
    if (!topic) return Response.json({error:"Topic not found"},{status:404});
    const localized=await localizeTree(topic,lang);
    return Response.json({topic:localized,language:lang},{headers:{"Cache-Control":"public, s-maxage=86400, stale-while-revalidate=604800"}});
  }}}
});
