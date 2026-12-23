import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BarChart3, Cpu, Database, Globe2, Layers3, ShieldCheck } from "lucide-react";

const holdings = [
  { ticker: "AAPL", group: "Texnologiya və platformalar" }, { ticker: "GOOGL", group: "Texnologiya və platformalar" }, { ticker: "META", group: "Texnologiya və platformalar" }, { ticker: "MSFT", group: "Texnologiya və platformalar" }, { ticker: "IBM", group: "Texnologiya və platformalar" }, { ticker: "TTWO", group: "Texnologiya və platformalar" },
  { ticker: "NVDA", group: "Yarımkeçiricilər və AI" }, { ticker: "AMD", group: "Yarımkeçiricilər və AI" }, { ticker: "AVGO", group: "Yarımkeçiricilər və AI" }, { ticker: "ASML", group: "Yarımkeçiricilər və AI" }, { ticker: "AMAT", group: "Yarımkeçiricilər və AI" }, { ticker: "TSM", group: "Yarımkeçiricilər və AI" }, { ticker: "MU", group: "Yarımkeçiricilər və AI" }, { ticker: "MRVL", group: "Yarımkeçiricilər və AI" }, { ticker: "INTC", group: "Yarımkeçiricilər və AI" }, { ticker: "LITE", group: "Yarımkeçiricilər və AI" }, { ticker: "GLW", group: "Yarımkeçiricilər və AI" },
  { ticker: "CRWD", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "EQIX", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "VRT", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "ETN", group: "Kibertəhlükəsizlik və infrastruktur" }, { ticker: "IREN", group: "Kibertəhlükəsizlik və infrastruktur" },
  { ticker: "MP", group: "Digər aktivlər" }, { ticker: "O", group: "Digər aktivlər" }, { ticker: "VOO", group: "ETF" }, { ticker: "ANT", group: "İzləmə siyahısı / dəqiqləşdirilməli" }, { ticker: "SPCX", group: "İzləmə siyahısı / dəqiqləşdirilməli" },
];

const groups = [...new Set(holdings.map((h) => h.group))];

export const Route = createFileRoute("/investor")({
  head: () => ({ meta: [{ title: "İnvestor | MILYONCHU" }, { name: "description", content: "Şəxsi investisiya portfeli, texnologiya bazarı, aktiv sinifləri və investorlar üçün analitika." }] }),
  component: InvestorPage,
});

function InvestorPage() {
  return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
    <section className="relative overflow-hidden bg-[#101b2b] px-6 py-20 text-white md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 text-xs font-semibold tracking-[.22em] text-[#9fc5f4]">MILYONCHU / INVEST</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">Kapitalı anla.<br/><span className="text-[#9fc5f4]">Gələcəyi araşdır.</span></h1>
        <p className="mt-7 max-w-2xl text-lg text-white/70">İnvestisiya düşüncələri, texnologiya şirkətləri, bazar trendləri və açıq portfel izləmə siyahım.</p>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#portfel" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101b2b]">Portfelə bax</a><a href="/xeberler" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white">Son xəbərlər <ArrowUpRight className="ml-1 inline" size={16}/></a></div>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-5 px-6 py-14 md:grid-cols-3 md:px-12">
      {[{icon:Cpu,title:"AI və yarımkeçiricilər",text:"GPU, yaddaş, litografiya, optika və çip istehsalı zənciri."},{icon:Database,title:"Data center və enerji",text:"Bulud infrastrukturu, elektrik təchizatı, soyutma və hesablama gücü."},{icon:Globe2,title:"Bazar və kapital",text:"Şirkət hesabatları, ETF-lər, makroiqtisadiyyat və risk."}].map((x)=><article key={x.title} className="rounded-3xl bg-white p-7 shadow-sm"><x.icon className="mb-5 text-[#1769c2]" size={27}/><h2 className="text-xl font-semibold">{x.title}</h2><p className="mt-3 text-sm leading-6 text-[#6e6e73]">{x.text}</p></article>)}
    </section>
    <section id="portfel" className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">AÇIQ PORTFEL / İZLƏMƏ SİYAHISI</p><h2 className="mt-3 text-4xl font-semibold tracking-tight">Mənim investisiya siyahım</h2><p className="mt-3 max-w-2xl text-sm text-[#6e6e73]">Paylaşdığım aktiv simvolları. Səhm sayı, alış qiyməti və portfeldəki çəki göstərilmir.</p></div><span className="rounded-full bg-[#e8f1fc] px-4 py-2 text-sm font-semibold text-[#1769c2]">{holdings.length} simvol</span></div>
      <div className="grid gap-6 md:grid-cols-2">{groups.map((group)=><article key={group} className="rounded-3xl border border-black/5 bg-white p-6"><h3 className="mb-5 flex items-center gap-2 text-lg font-semibold"><Layers3 size={18} className="text-[#1769c2]"/>{group}</h3><div className="flex flex-wrap gap-2">{holdings.filter(h=>h.group===group).map(h=><span key={h.ticker} className="rounded-xl border border-[#e5e5e8] bg-[#fafafa] px-3 py-2 text-sm font-bold tracking-wide">{h.ticker}</span>)}</div></article>)}</div>
      <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950"><ShieldCheck className="mr-2 inline" size={18}/>ANT və SPCX simvollarının konkret emitent və alət statusu ayrıca yoxlanmalıdır. Onları hazırda təsdiqlənmiş birjada listinqdə olan səhm kimi təqdim etmirik. Bu səhifə şəxsi izləmə siyahısıdır, alış-satış çağırışı deyil.</div>
    </section>
    <section className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">İNVESTOR BƏLƏDÇİSİ</p><h2 className="mt-3 text-4xl font-semibold">Araşdırma üçün əsas istiqamətlər</h2><div className="mt-8 grid gap-4 md:grid-cols-2">{["Şirkətin biznes modeli və rəqabət üstünlüyü","Gəlir, mənfəət, sərbəst pul axını və borc","Qiymətləndirmə: P/E, EV/EBITDA, FCF yield","Risk, diversifikasiya və mövqe ölçüsü","Rüblük hesabatlar və rəhbərliyin proqnozları","Uzunmüddətli texnoloji trendlər"].map((x,i)=><div key={x} className="flex gap-4 rounded-2xl bg-[#f5f5f7] p-5"><span className="font-mono text-sm text-[#1769c2]">0{i+1}</span><p className="font-medium">{x}</p></div>)}</div><p className="mt-8 text-xs leading-6 text-[#6e6e73]">Mən maliyyə məsləhətçisi deyiləm. Bu bölmə şəxsi maraq və maarifləndirmə xarakterlidir. Bazar qiymətləri və şirkət göstəriciləri ayrıca canlı məlumat mənbəyinə qoşulmayıb.</p></div></section>
  </div>;
}
