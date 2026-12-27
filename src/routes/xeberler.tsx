import { createFileRoute } from "@tanstack/react-router";
import { Atom, Building2, Cpu, Landmark, RadioTower, Shield, Zap } from "lucide-react";
import { NewsDesk } from "@/components/site/NewsDesk";
import { useLanguage } from "@/lib/i18n";

const categories = [{icon:Landmark,name:{az:"Maliyyə və bazarlar",en:"Finance & markets",ru:"Финансы и рынки"}},{icon:Cpu,name:{az:"Süni intellekt və çiplər",en:"AI & semiconductors",ru:"ИИ и микросхемы"}},{icon:Zap,name:{az:"Enerji və məlumat mərkəzləri",en:"Energy & data centers",ru:"Энергетика и дата-центры"}},{icon:Shield,name:{az:"Kibertəhlükəsizlik",en:"Cybersecurity",ru:"Кибербезопасность"}},{icon:Atom,name:{az:"Elmi kəşflər",en:"Scientific discoveries",ru:"Научные открытия"}},{icon:Building2,name:{az:"Daşınmaz əmlak və memarlıq",en:"Real estate & architecture",ru:"Недвижимость и архитектура"}},{icon:RadioTower,name:{az:"Kosmos və telekommunikasiya",en:"Space & telecom",ru:"Космос и телекоммуникации"}}];

export const Route = createFileRoute("/xeberler")({
 head: () => ({ meta: [{ title: "Xəbərlər və texnologiya | MILYONCHU" }, { name: "description", content: "Maliyyə bazarları, şirkətlər, süni intellekt, daşınmaz əmlak və texnologiya üzrə seçilmiş xəbərlər." }], links: [{ rel: "canonical", href: "https://milyonchu.pages.dev/xeberler" }] }),
 component: NewsPage,
});

function NewsPage(){
 const { t, language } = useLanguage();
 return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
  <section className="relative overflow-hidden bg-[#101b2b] px-6 py-20 text-white md:px-12 md:py-28"><div className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full bg-[#1d5d92]/30 blur-3xl"/><div className="relative mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.22em] text-[#9fc5f4]">MILYONCHU / XƏBƏR MƏRKƏZİ</p><h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">{t("newsHero")}<br/><span className="text-[#9fc5f4]">{t("newsHero2")}</span></h1><p className="mt-7 max-w-2xl text-lg text-white/70">{t("newsIntro")}</p><div className="mt-9 flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-white/60"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/> {language==="az"?"CANLI XƏBƏRLƏR / AVTOMATİK YENİLƏNMƏ":language==="ru"?"НОВОСТИ / АВТООБНОВЛЕНИЕ":"LIVE NEWS / AUTO-REFRESH"}</div></div></section>
  <section className="mx-auto max-w-6xl px-6 py-14 md:px-12"><div className="flex items-center gap-3"><RadioTower className="text-[#1769c2]"/><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{t("categories")}</p><h2 className="text-3xl font-semibold">{t("whatFollow")}</h2></div></div><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map(c=><div key={c.name.az} className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm"><c.icon className="text-[#1769c2]" size={21}/><span className="text-sm font-semibold">{c.name[language]}</span></div>)}</div></section>
  <section className="bg-white"><NewsDesk/></section>

 </div>;
}
