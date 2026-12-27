import { createFileRoute } from "@tanstack/react-router";

const SKIP_KEYS = new Set(["id", "path", "image", "url", "ticker", "number", "formula", "icon", "tone", "to", "name"]);

async function translate(value: string, target: "en" | "ru"): Promise<string> {
  if (!value.trim() || value.length < 2 || /^https?:\\/\\//i.test(value) || /^[A-Z0-9._/-]{1,14}$/.test(value) || /^\\d+(\\.\\d+)?%?$/.test(value)) {
    return value;
  }

  try {
    const endpoint = new URL("https://translate.googleapis.com/translate_a/single");
    endpoint.searchParams.set("client", "gtx");
    endpoint.searchParams.set("sl", "auto");
    endpoint.searchParams.set("tl", target);
    endpoint.searchParams.set("dt", "t");
    endpoint.searchParams.set("q", value.slice(0, 900));
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(6500) });
    if (!response.ok) return value;
    const data = await response.json() as unknown[][];
    const segments = data[0] as unknown[][];
    return segments.map((part) => typeof part[0] === "string" ? part[0] : "").join("") || value;
  } catch {
    return value;
  }
}

async function walk(
  value: unknown,
  target: "en" | "ru",
  key = "",
  budget = { count: 0 },
): Promise<unknown> {
  if (typeof value === "string") {
    if (SKIP_KEYS.has(key) || /^https?:\\/\\//i.test(value) || /^[A-Z0-9._/-]{1,14}$/.test(value) || /^\\d+(\\.\\d+)?%?$/.test(value)) {
      return value;
    }
    if (budget.count >= 60) return value;
    budget.count += 1;
    return translate(value, target);
  }

  if (Array.isArray(value)) {
    const output: unknown[] = [];
    for (let index = 0; index < value.length; index += 12) {
      const batch = value.slice(index, index + 12);
      output.push(...await Promise.all(batch.map((item) => walk(item, target, key, budget))));
    }
    return output;
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    const output: Array<[string, unknown]> = [];
    for (let index = 0; index < entries.length; index += 12) {
      const batch = entries.slice(index, index + 12);
      output.push(...await Promise.all(batch.map(async ([childKey, child]) => [
        childKey,
        await walk(child, target, childKey, budget),
      ] as [string, unknown])));
    }
    return Object.fromEntries(output);
  }

  return value;
}

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const contentLength = Number(request.headers.get("content-length") ?? 0);
        if (contentLength > 50_000) return Response.json({ error: "Request is too large." }, { status: 413 });

        let body: { content?: unknown; language?: string };
        try {
          const raw = await request.text();
          if (raw.length > 50_000) return Response.json({ error: "Request is too large." }, { status: 413 });
          body = JSON.parse(raw) as { content?: unknown; language?: string };
        } catch {
          return Response.json({ error: "Invalid JSON." }, { status: 400 });
        }

        if ((body.language !== "en" && body.language !== "ru") || body.content === undefined) {
          return Response.json({ error: "Invalid request." }, { status: 400 });
        }

        const content = await walk(body.content, body.language);
        return Response.json({ content }, { headers: { "Cache-Control": "private, max-age=0, no-store" } });
      },
    },
  },
});
