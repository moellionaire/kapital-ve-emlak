import { defineEventHandler, getQuery, setHeader } from "h3";

const FALLBACK_TICKERS = ["AAPL","AMAT","AMD","ANT","ASML","AVGO","CRWD","EQIX","ETN","GLW","GOOGL","IBM","INTC","IREN","LITE","META","MRVL","MSFT","MU","MP","NVDA","O","SPCX","TSM","TTWO","VRT","VOO"];

export default defineEventHandler(async (event) => {
  const raw = String(getQuery(event).symbols ?? FALLBACK_TICKERS.join(","));
  const symbols = [...new Set(raw.split(",").map((s) => s.trim().toUpperCase()).filter((s) => /^[A-Z.]{1,8}$/.test(s)))].slice(0, 35);
  const results = await Promise.all(symbols.map(async (symbol) => {
    try {
      const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=1d&interval=5m`, {
        headers: { "User-Agent": "Mozilla/5.0 MILYONCHU/1.0", "Accept": "application/json" },
      });
      if (!response.ok) throw new Error(`Quote provider returned ${response.status}`);
      const payload = await response.json() as {
        chart?: { result?: Array<{ meta?: { regularMarketPrice?: number; chartPreviousClose?: number; currency?: string; regularMarketTime?: number } }> };
      };
      const meta = payload.chart?.result?.[0]?.meta;
      if (!meta || typeof meta.regularMarketPrice !== "number") throw new Error("No quote data");
      const previous = meta.chartPreviousClose;
      return {
        symbol,
        price: meta.regularMarketPrice,
        currency: meta.currency ?? "USD",
        changePercent: previous ? ((meta.regularMarketPrice - previous) / previous) * 100 : null,
        asOf: meta.regularMarketTime ? new Date(meta.regularMarketTime * 1000).toISOString() : new Date().toISOString(),
      };
    } catch {
      return { symbol, price: null, currency: "USD", changePercent: null, asOf: null };
    }
  }));
  setHeader(event, "Cache-Control", "public, max-age=60, s-maxage=120");
  return { quotes: results, provider: "Yahoo Finance public chart endpoint", note: "Quotes may be delayed and are not an execution price." };
});
