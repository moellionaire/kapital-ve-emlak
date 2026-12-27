import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useMemo, useState } from "react";
import { ArrowRight, Box, Brush, Building2, Calculator, DraftingCompass, Hammer, Ruler } from "lucide-react";
const RoomPreview = lazy(() => import("@/components/site/RoomPreview").then((module) => ({ default: module.RoomPreview })));
import { useLanguage } from "@/lib/i18n";
import { useLocalizedContent } from "@/lib/useLocalizedContent";

export const Route = createFileRoute("/memarliq")({
 head: () => ({ meta: [{ title: "Memarlıq, dizayn və renovasiya | MILYONCHU" }, { name: "description", content: "Memarlıq, interyer dizaynı, təmir, smeta və əmlak alıb yeniləyərək satmaq üçün layihə platforması." }], links: [{ rel: "canonical", href: "https://milyonchu.pages.dev/memarliq" }] }),
 component: PropertyStudio,
});

const studioCopy = {
  cards:[
    {t:"Memarlıq",d:"Planlaşdırma, fasad, eksteryer və məkan həlli."},
    {t:"İnteryer dizaynı",d:"Material, rəng, mebel, işıq və funksional zonalar."},
    {t:"3D vizualizasiya",d:"Həcmli modellər, render və təqdimat."},
    {t:"Təmir və icra",d:"Smeta, material siyahısı, iş qrafiki və nəzarət."}
  ],
  fields:["Alış qiyməti","Rəsmiləşdirmə","Təmir və material","Mebel və avadanlıq","Digər xərclər","Gözlənilən satış"],
  steps:[
    {t:"Alış",d:"Lokasiya və bazar analizi"},
    {t:"Ölçü",d:"Plan, ölçü və texniki baxış"},
    {t:"Dizayn",d:"Konsept və material seçimi"},
    {t:"Təmir",d:"Smeta və icra nəzarəti"},
    {t:"Satış",d:"Qiymət və mənfəət analizi"}
  ]
};
function PropertyStudio(){
 const { t, language } = useLanguage();
 const copy = useLocalizedContent(studioCopy);
 const [buy,setBuy]=useState("120000"); const [fees,setFees]=useState("2500"); const [repair,setRepair]=useState("18000"); const [furniture,setFurniture]=useState("7000"); const [other,setOther]=useState("2500"); const [sell,setSell]=useState("175000");
 const n=(v:string)=>Math.max(0,Number(v)||0);
 const total=useMemo(()=>n(buy)+n(fees)+n(repair)+n(furniture)+n(other),[buy,fees,repair,furniture,other]);
 const profit=n(sell)-total; const roi=total>0?profit/total*100:0;
 const fields=copy.fields.map((label,i)=>({label,value:[buy,fees,repair,furniture,other,sell][i]!,set:[setBuy,setFees,setRepair,setFurniture,setOther,setSell][i]!}));
 const fmt=(v:number)=>new Intl.NumberFormat(language==="az"?"az-AZ":language==="ru"?"ru-RU":"en-US",{style:"currency",currency:"AZN",maximumFractionDigits:0}).format(v);
 return <div className="min-h-screen bg-white text-[#1d1d1f]">
  <section className="relative min-h-[560px] overflow-hidden bg-[#18221f] px-6 py-24 text-white md:px-12"><div className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(90deg,#18221f 0%,transparent 100%),url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85)",backgroundSize:"cover",backgroundPosition:"center"}}/><div className="relative mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.22em] text-[#c6d4c8]">MILYONCHU / DESIGN & PROPERTY</p><h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">{t("designTitle")}<br/><span className="text-[#c6d4c8]">{t("designTitle2")}</span></h1><p className="mt-7 max-w-2xl text-lg text-white/75">{t("designIntro")}</p></div></section>
  <section className="mx-auto max-w-6xl px-6 py-16 md:px-12"><p className="text-xs font-semibold tracking-[.2em] text-[#6d806f]">{t("studio")}</p><h2 className="mt-3 text-4xl font-semibold">{t("designToBuild")}</h2><div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[{i:DraftingCompass,...copy.cards[0]},{i:Brush,...copy.cards[1]},{i:Box,...copy.cards[2]},{i:Hammer,...copy.cards[3]}].map(x=><article key={x.t} className="rounded-3xl bg-[#f5f6f3] p-6"><x.i size={26} className="text-[#6d806f]"/><h3 className="mt-5 text-xl font-semibold">{x.t}</h3><p className="mt-3 text-sm leading-6 text-[#6e6e73]">{x.d}</p></article>)}</div><div className="mt-12"><Suspense fallback={<div className="h-[390px] rounded-3xl bg-[#e8e9e5] sm:h-[480px]" aria-label="3D otaq modeli yüklənir" />}><RoomPreview/></Suspense></div></section>
  <section className="bg-[#f5f6f3] px-6 py-16 md:px-12"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-semibold tracking-[.2em] text-[#6d806f]">{t("buyRenovateSell")}</p><h2 className="mt-3 text-4xl font-semibold">{t("projectProfit")}</h2><p className="mt-5 text-sm leading-7 text-[#626963]">Mənzili al, təmir et və sat modelində alışdan satışadək bütün xərcləri daxil et. Kalkulyator təxmini layihə mənfəətini və investisiya gəlirliliyini göstərir.</p><div className="mt-7 flex items-start gap-3 text-sm text-[#626963]"><Calculator className="shrink-0 text-[#6d806f]"/>Hesablamaya vergi, maliyyələşmə faizi, satış komissiyası və gözlənilməz xərcləri ayrıca daxil etməyi unutma.</div></div><div className="rounded-3xl bg-white p-6 shadow-sm md:p-8"><div className="grid gap-4 sm:grid-cols-2">{fields.map(f=><label key={f.label} className="block"><span className="mb-2 block text-xs font-semibold text-[#6e6e73]">{f.label} (AZN)</span><input inputMode="decimal" type="number" min="0" value={f.value} onChange={e=>f.set(e.target.value)} className="w-full rounded-xl border border-[#dedee2] bg-white px-4 py-3 text-base outline-none focus:border-[#6d806f]"/></label>)}</div><div className="mt-7 grid gap-3 rounded-2xl bg-[#18221f] p-5 text-white sm:grid-cols-3"><div><p className="text-xs text-white/60">{t("totalCost")}</p><p className="mt-1 text-xl font-semibold">{fmt(total)}</p></div><div><p className="text-xs text-white/60">{t("profit")}</p><p className="mt-1 text-xl font-semibold">{fmt(profit)}</p></div><div><p className="text-xs text-white/60">{t("roi")}</p><p className="mt-1 text-xl font-semibold">{roi.toFixed(1)}%</p></div></div><p className="mt-4 text-xs leading-5 text-[#777]">Nəticə ilkin ssenari hesablamasıdır, bazar qiymətinə və faktiki xərclərə zəmanət vermir.</p></div></div></section>
  <section className="mx-auto max-w-6xl px-6 py-16 md:px-12"><p className="text-xs font-semibold tracking-[.2em] text-[#6d806f]">{t("workflow")}</p><h2 className="mt-3 text-4xl font-semibold">{t("projectFlow")}</h2><div className="mt-9 grid gap-6 md:grid-cols-5">{[{i:Building2,...copy.steps[0]},{i:Ruler,...copy.steps[1]},{i:Brush,...copy.steps[2]},{i:Hammer,...copy.steps[3]},{i:ArrowRight,...copy.steps[4]}].map((x,i)=><div key={x.t} className="border-t-2 border-[#cbd5cb] pt-5"><span className="text-xs font-semibold text-[#6d806f]">0{i+1}</span><x.i className="my-4 text-[#6d806f]" size={24}/><h3 className="font-semibold">{x.t}</h3><p className="mt-2 text-sm text-[#6e6e73]">{x.d}</p></div>)}</div></section>
 </div>;
}
