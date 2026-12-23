import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Atom, Building2, Cpu, Landmark, RadioTower, Shield, Zap } from "lucide-react";
import { NewsDesk } from "@/components/site/NewsDesk";
import { useLanguage } from "@/lib/i18n";

const sources = [
 {name:"CNBC · Top News",url:"https://www.cnbc.com/id/100003114/device/rss/rss.html",tag:"Markets"},
 {name:"CNBC · Business & Investing",url:"https://www.cnbc.com/id/10001147/device/rss/rss.html",tag:"Finance"},
 {name:"CNBC · Technology",url:"https://www.cnbc.com/id/19854910/device/rss/rss.html",tag:"Technology"},
 {name:"CNBC · Real Estate",url:"https://www.cnbc.com/id/10000115/device/rss/rss.html",tag:"Property"},
 {name:"CNBC · Energy",url:"https://www.cnbc.com/id/19836768/device/rss/rss.html",tag:"Energy"},
 {name:"Google AI",url:"https://blog.google/technology/ai/",tag:"Artificial intelligence"},
 {name:"NVIDIA Newsroom",url:"https://nvidianews.nvidia.com/",tag:"Semiconductors"},
 {name:"MIT Technology Review",url:"https://www.technologyreview.com/",tag:"Science & technology"},
];
const categories = [{icon:Landmark,name:"Finance & markets"},{icon:Cpu,name:"AI & semiconductors"},{icon:Zap,name:"Energy & data centers"},{icon:Shield,name:"Cybersecurity"},{icon:Atom,name:"Scientific discoveries"},{icon:Building2,name:"Real estate & architecture"},{icon:RadioTower,name:"Space & telecom"}];

export const Route = createFileRoute("/xeberler")({
 head:()=>({meta:[{title:"News & technology | MILYONCHU"},{name:"description",content:"Live financial headlines, company news, artificial intelligence, real estate and technology updates for curious investors."}]}),
 component: NewsPage,
});

function NewsPage(){
 const { t } = useLanguage();
 return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
  <section className="relative overflow-hidden bg-[#101b2b] px-6 py-20 text-white md:px-12 md:py-28"><div className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full bg-[#1d5d92]/30 blur-3xl"/><div className="relative mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.22em] text-[#9fc5f4]">MILYONCHU / NEWSROOM</p><h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">{t("newsHero")}<br/><span className="text-[#9fc5f4]">{t("newsHero2")}</span></h1><p className="mt-7 max-w-2xl text-lg text-white/70">{t("newsIntro")}</p><div className="mt-9 flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-white/60"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/> LIVE / 9 FEEDS / AUTO-REFRESH</div></div></section>
  <section className="mx-auto max-w-6xl px-6 py-14 md:px-12"><div className="flex items-center gap-3"><RadioTower className="text-[#1769c2]"/><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("categories")}</p><h2 className="text-3xl font-semibold">{t("whatFollow")}</h2></div></div><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map(c=><div key={c.name} className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm"><c.icon className="text-[#1769c2]" size={21}/><span className="text-sm font-semibold">{c.name}</span></div>)}</div></section>
  <section className="bg-white"><NewsDesk/></section>
  <section className="mx-auto max-w-6xl px-6 py-16 md:px-12"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("liveSources")}</p><h2 className="mt-3 text-4xl font-semibold">{t("followNews")}</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-[#6e6e73]">MILYONCHU displays headlines and short summaries from public RSS feeds. Each item links to the publisher's original article. Content and reporting remain the property of their respective publishers.</p><div className="mt-8 grid gap-3 md:grid-cols-2">{sources.map(s=><a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-[#e5e5e8] bg-white p-5 transition hover:border-[#1769c2]"><div><span className="text-xs font-semibold uppercase tracking-wider text-[#1769c2]">{s.tag}</span><h3 className="mt-1 text-lg font-semibold">{s.name}</h3></div><ArrowUpRight className="text-[#8b8b91] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={20}/></a>)}</div><div className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#1769c2]"><Cpu size={18}/>{t("sourceStatus")}</div></section>
 </div>;
}
