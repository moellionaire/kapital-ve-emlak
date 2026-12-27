import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { ArrowUpRight, Cpu, Database, Globe2, Layers3, ShieldCheck, ExternalLink } from "lucide-react";

const holdings = [
  { ticker: "AAPL", group: "Texnologiya və platformalar" }, { ticker: "GOOGL", group: "Texnologiya və platformalar" }, { ticker: "META", group: "Texnologiya və platformalar" }, { ticker: "MSFT", group: "Texnologiya və platformalar" }, { ticker: "IBM", group: "Texnologiya və platformalar" }, { ticker: "TTWO", group: "Texnologiya və platformalar" },
  { ticker: "NVDA", group: "Yarımkeçiricilər və AI" }, { ticker: "AMD", group: "Yarımkeçiricilər və AI" }, { ticker: "AVGO", group: "Yarımkeçiricilər və AI" }, { ticker: "ASML", group: "Yarımkeçiricilər və AI" }, { ticker: "AMAT", group: "Yarımkeçiricilər və AI" }, { ticker: "TSM", group: "Yarımkeçiricilər və AI" }, { ticker: "MU", group: "Yarımkeçiricilər və AI" }, { ticker: "MRVL", group: "Yarımkeçiricilər və AI" }, { ticker: "INTC", group: "Yarımkeçiricilər və AI" }, { ticker: "LITE", group: "Yarımkeçiricilər və AI" }, { ticker: "GLW", group: "Yarımkeçiricilər və AI" },
  { ticker: "CRWD", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "EQIX", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "VRT", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "ETN", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "IREN", group: "Kibertəhlükəsizlik və infrastruktur" },
  { ticker: "MP", group: "Digər aktivlər" }, { ticker: "O", group: "Digər aktivlər" }, { ticker: "VOO", group: "ETF" }, { ticker: "ANT", group: "AI və süni intellekt" }, { ticker: "SPCX", group: "Kosmik texnologiyalar" },
];

const featuredCompanies = [
  {
    ticker: "ANT",
    name: "Anthropic, PBC",
    sector: { az: "Süni intellekt / AI", en: "Artificial intelligence", ru: "Искусственный интеллект" },
    description: {
      az: "Claude ailəsinin yaradıcısı. Şirkət əsasən qabaqcıl AI modelləri, Claude platforması və müəssisələr üçün süni intellekt həlləri hazırlayır.",
      en: "The company behind the Claude family. Its work focuses on frontier AI models, the Claude platform and enterprise AI products.",
      ru: "Разработчик семейства Claude. Компания занимается передовыми моделями ИИ, платформой Claude и корпоративными решениями на основе искусственного интеллекта.",
    },
    exchange: "NASDAQ: ANT",
    website: "https://www.anthropic.com",
  },
  {
    ticker: "SPCX",
    name: "Space Exploration Technologies Corp. (SpaceX)",
    sector: { az: "Kosmik texnologiyalar", en: "Space technology", ru: "Космические технологии" },
    description: {
      az: "Elon Musk tərəfindən qurulan kosmik texnologiya şirkəti. Raket buraxılışları, Falcon və Starship proqramları, Starlink peyk interneti üzərində işləyir.",
      en: "The space technology company founded by Elon Musk. Its activities include launch services, the Falcon and Starship programs, and Starlink satellite internet.",
      ru: "Космическая технологическая компания, основанная Илоном Маском. Основные направления: космические запуски, программы Falcon и Starship, спутниковый интернет Starlink.",
    },
    exchange: "NASDAQ: SPCX",
    website: "https://www.spacex.com",
  },
];

const groups = [...new Set(holdings.map((h) => h.group))];

export const Route = createFileRoute("/investor")({
  head: () => ({ meta: [{ title: "İnvestor izləmə siyahısı | MILYONCHU" }, { name: "description", content: "İnvestisiya izləmə siyahısı, texnologiya şirkətləri, bazar məlumatları və investor araşdırmaları." }], links: [{ rel: "canonical", href: "https://milyonchu.pages.dev/investor" }] }),
  component: InvestorPage,
});

type Quote = { symbol: string; price: number | null; currency: string; changePercent: number | null; asOf: string | null };

function InvestorPage() {
  const { t, language } = useLanguage();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [quotesLoaded, setQuotesLoaded] = useState(false);
  useEffect(() => {
    let active = true;
    fetch("/api/quotes")
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Quote request failed")))
      .then((data: { quotes?: Quote[] }) => { if (active) setQuotes(data.quotes ?? []); })
      .catch(() => { if (active) setQuotes([]); })
      .finally(() => { if (active) setQuotesLoaded(true); });
    return () => { active = false; };
  }, []);
  const quoteMap = new Map(quotes.map((quote) => [quote.symbol, quote]));
  const groupLabel = (group: string) => group === "Texnologiya və platformalar" ? t("marketPlatforms") : group === "Yarımkeçiricilər və AI" ? t("chips") : group === "Kibertəhlükəsizlik və infrastruktur" ? t("infrastructure") : group === "ETF" ? t("etf") : group === "Digər aktivlər" ? t("otherAssets") : group === "AI və süni intellekt" ? t("aiCompanies") : group === "Kosmik texnologiyalar" ? t("spaceTech") : t("verify");
  const featuredTitle = language === "en" ? "Company profiles" : language === "ru" ? "Профили компаний" : "Şirkət profilləri";
  const featuredIntro = language === "en" ? "The two additions to the watchlist, with their businesses and official investor/company links." : language === "ru" ? "Две компании из списка наблюдения: их деятельность и официальные сайты." : "İzləmə siyahısına əlavə etdiyimiz iki şirkətin fəaliyyəti və rəsmi saytları.";
  const liveLabel = language === "en" ? "Market quote" : language === "ru" ? "Биржевая котировка" : "Bazar qiyməti";
  const delayedNote = language === "en" ? "Quotes may be delayed. A blank quote means the data provider did not return a value." : language === "ru" ? "Котировки могут задерживаться. Пустое значение означает, что поставщик данных не вернул цену." : "Qiymətlər gecikə bilər. Qiymətin görünməməsi məlumat provayderinin həmin anda cavab qaytarmadığı deməkdir.";
  const officialSite = language === "en" ? "Official website" : language === "ru" ? "Официальный сайт" : "Rəsmi sayt";
  return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
    <section className="relative overflow-hidden bg-[#101b2b] px-6 py-20 text-white md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-xs font-semibold tracking-[.22em] text-[#9fc5f4]">MILYONCHU / INVEST</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">{t("investTitle")}<br/><span className="text-[#9fc5f4]">{t("investTitle2")}</span></h1>
        <p className="mt-7 max-w-2xl text-lg text-white/70">{t("investIntro")}</p>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#portfel" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101b2b]">{t("portfolio")}</a><a href="/xeberler" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white">{t("latestNews")} <ArrowUpRight className="ml-1 inline" size={16}/></a></div>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-5 px-6 py-14 md:grid-cols-3 md:px-12">
      {[{icon:Cpu,title:"AI və yarımkeçiricilər",text:"GPU, yaddaş, litografiya, optika və çip istehsalı zənciri."},{icon:Database,title:"Data center və enerji",text:"Bulud infrastrukturu, elektrik təchizatı, soyutma və hesablama gücü."},{icon:Globe2,title:"Bazar və kapital",text:"Şirkət hesabatları, ETF-lər, makroiqtisadiyyat və risk."}].map((x)=><article key={x.title} className="rounded-3xl bg-white p-7 shadow-sm"><x.icon className="mb-5 text-[#1769c2]" size={27}/><h2 className="text-xl font-semibold">{x.title}</h2><p className="mt-3 text-sm leading-6 text-[#6e6e73]">{x.text}</p></article>)}
    </section>
    <section id="portfel" className="mx-auto max-w-6xl px-6 pb-12 md:px-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("portfolioLabel")}</p><h2 className="mt-3 text-4xl font-semibold tracking-tight">{t("myPortfolio")}</h2><p className="mt-3 max-w-2xl text-sm text-[#6e6e73]">{t("portfolioNote")}</p></div><span className="rounded-full bg-[#e8f1fc] px-4 py-2 text-sm font-semibold text-[#1769c2]">{holdings.length} simvol</span></div>
      <div className="grid gap-6 md:grid-cols-2">{groups.map((group)=><article key={group} className="rounded-3xl border border-black/5 bg-white p-6"><h3 className="mb-5 flex items-center gap-2 text-lg font-semibold"><Layers3 size={18} className="text-[#1769c2]"/>{groupLabel(group)}</h3><div className="flex flex-wrap gap-2">{holdings.filter(h=>h.group===group).map(h=>{const quote=quoteMap.get(h.ticker);return <span key={h.ticker} className="rounded-xl border border-[#e5e5e8] bg-[#fafafa] px-3 py-2 text-sm font-bold tracking-wide"><span>{h.ticker}</span>{quote?.price !== null && quote?.price !== undefined && <span className="ml-2 text-xs font-medium text-[#6e6e73]">{new Intl.NumberFormat("en-US",{style:"currency",currency:quote.currency,maximumFractionDigits:2}).format(quote.price)}{quote.changePercent !== null && <span className={quote.changePercent>=0?"ml-1 text-emerald-700":"ml-1 text-rose-700"}>{quote.changePercent>=0?"+":""}{quote.changePercent.toFixed(2)}%</span>}</span>}</span>;})}</div></article>)}</div>
      <p className="mt-4 text-xs leading-5 text-[#77777d]">{quotesLoaded ? delayedNote : (language === "en" ? "Loading market data…" : language === "ru" ? "Загрузка рыночных данных…" : "Bazar məlumatları yüklənir…")}</p>
    </section>
    <section className="mx-auto max-w-6xl px-6 pb-16 md:px-12">
      <div className="mb-7"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("featuredCompanies")}</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">{featuredTitle}</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6e6e73]">{featuredIntro}</p></div>
      <div className="grid gap-5 md:grid-cols-2">{featuredCompanies.map((company) => {
        const quote = quoteMap.get(company.ticker);
        return <article key={company.ticker} className="rounded-3xl border border-black/5 bg-white p-7 shadow-sm">
          <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold tracking-[.18em] text-[#1769c2]">{company.exchange}</p><h3 className="mt-2 text-2xl font-semibold">{company.name}</h3><p className="mt-2 text-sm font-medium text-[#77777d]">{company.sector[language]}</p></div><span className="rounded-xl bg-[#edf4fc] px-3 py-2 text-sm font-bold text-[#1769c2]">{company.ticker}</span></div>
          <p className="mt-5 text-sm leading-7 text-[#55555c]">{company.description[language]}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeeef0] pt-5"><div><p className="text-xs text-[#77777d]">{liveLabel}</p><p className="mt-1 text-xl font-semibold tabular-nums">{quote?.price != null ? new Intl.NumberFormat("en-US",{style:"currency",currency:quote.currency,maximumFractionDigits:2}).format(quote.price) : "—"}{quote?.changePercent != null && <span className={quote.changePercent>=0?"ml-2 text-sm text-emerald-700":"ml-2 text-sm text-rose-700"}>{quote.changePercent>=0?"+":""}{quote.changePercent.toFixed(2)}%</span>}</p></div><a href={company.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#dfe6ef] px-4 py-2.5 text-sm font-semibold hover:bg-[#f5f8fc]">{officialSite}<ExternalLink size={14}/></a></div>
        </article>;
      })}</div>
    </section>
    <section className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
      <div className="rounded-2xl border border-[#dce7f4] bg-[#f3f7fc] p-5 text-sm leading-6 text-[#31445b]"><ShieldCheck className="mr-2 inline" size={18}/>{language === "en" ? "ANT is Anthropic, PBC; SPCX is Space Exploration Technologies Corp. (SpaceX). Both are listed Nasdaq common stocks. This is a personal watchlist, not a buy or sell recommendation." : language === "ru" ? "ANT — Anthropic, PBC; SPCX — Space Exploration Technologies Corp. (SpaceX). Обе компании представлены на Nasdaq как публичные акции. Это личный список наблюдения, а не рекомендация покупать или продавать." : "ANT — Anthropic, PBC; SPCX — Space Exploration Technologies Corp. (SpaceX). Hər iki şirkət Nasdaq-da açıq səhmlər kimi listinqdədir. Bu səhifə şəxsi izləmə siyahısıdır, alış-satış çağırışı deyil."}</div>
    </section>
    <section className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("investorGuide")}</p><h2 className="mt-3 text-4xl font-semibold">{t("research")}</h2><div className="mt-8 grid gap-4 md:grid-cols-2">{["Şirkətin biznes modeli və rəqabət üstünlüyü","Gəlir, mənfəət, sərbəst pul axını və borc","Qiymətləndirmə: P/E, EV/EBITDA, FCF yield","Risk, diversifikasiya və mövqe ölçüsü","Rüblük hesabatlar və rəhbərliyin proqnozları","Uzunmüddətli texnoloji trendlər"].map((x,i)=><div key={x} className="flex gap-4 rounded-2xl bg-[#f5f5f7] p-5"><span className="font-mono text-sm text-[#1769c2]">0{i+1}</span><p className="font-medium">{x}</p></div>)}</div><p className="mt-8 text-xs leading-6 text-[#6e6e73]">Mən maliyyə məsləhətçisi deyiləm. {t("disclaimer")}</p></div></section>
  </div>;
}
