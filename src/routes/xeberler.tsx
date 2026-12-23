import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Atom, Building2, Cpu, Landmark, RadioTower, Shield, Zap } from "lucide-react";

const sources = [
 {name:"Reuters Technology",url:"https://www.reuters.com/technology/",tag:"Texnologiya"},
 {name:"Reuters Markets",url:"https://www.reuters.com/markets/",tag:"Bazarlar"},
 {name:"SEC EDGAR",url:"https://www.sec.gov/edgar/search/",tag:"Şirkət hesabatları"},
 {name:"NVIDIA Newsroom",url:"https://nvidianews.nvidia.com/",tag:"AI və çiplər"},
 {name:"AMD Newsroom",url:"https://www.amd.com/en/newsroom.html",tag:"Yarımkeçiricilər"},
 {name:"TSMC Newsroom",url:"https://pr.tsmc.com/english",tag:"İstehsal"},
 {name:"Google AI",url:"https://blog.google/technology/ai/",tag:"Süni intellekt"},
 {name:"MIT Technology Review",url:"https://www.technologyreview.com/",tag:"Elmi yeniliklər"},
];
const categories = [{icon:Landmark,name:"Maliyyə və birja"},{icon:Cpu,name:"AI və yarımkeçiricilər"},{icon:Zap,name:"Enerji və data center"},{icon:Shield,name:"Kibertəhlükəsizlik"},{icon:Atom,name:"Elmi kəşflər"},{icon:Building2,name:"Əmlak və memarlıq"},{icon:RadioTower,name:"Kosmos və telekommunikasiya"}];

export const Route = createFileRoute("/xeberler")({
 head:()=>({meta:[{title:"Xəbərlər və texnoloji inkişaf | MILYONCHU"},{name:"description",content:"İnvestorlar üçün maliyyə xəbərləri, şirkət hesabatları, süni intellekt və texnoloji yeniliklər."}]}),
 component: NewsPage,
});

function NewsPage(){
 return <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f]">
  <section className="bg-[#101b2b] px-6 py-20 text-white md:px-12 md:py-28"><div className="mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.22em] text-[#9fc5f4]">MILYONCHU / NEWSROOM</p><h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">Dünyada nə baş verir?<br/><span className="text-[#9fc5f4]">Gələcək haraya gedir?</span></h1><p className="mt-7 max-w-2xl text-lg text-white/70">Bazarları, investorlar üçün əhəmiyyətli hadisələri və texnoloji sıçrayışları izləmək üçün redaksiya mərkəzi.</p></div></section>
  <section className="mx-auto max-w-6xl px-6 py-14 md:px-12"><div className="flex items-center gap-3"><RadioTower className="text-[#1769c2]"/><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">XƏBƏR İSTİQAMƏTLƏRİ</p><h2 className="text-3xl font-semibold">Nələri izləyirik</h2></div></div><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map(c=><div key={c.name} className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm"><c.icon className="text-[#1769c2]" size={21}/><span className="text-sm font-semibold">{c.name}</span></div>)}</div></section>
  <section className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">CANLI MƏNBƏLƏR</p><h2 className="mt-3 text-4xl font-semibold">Xəbərləri haradan izləyirik</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-[#6e6e73]">Bu mərhələdə etibarlı redaksiya və şirkət mənbələrinə birbaşa keçidlər təqdim olunur. Mənbələrdəki son yenilikləri açıb yoxlamaq mümkündür.</p><div className="mt-8 grid gap-3 md:grid-cols-2">{sources.map(s=><a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-2xl border border-[#e5e5e8] p-5 hover:border-[#1769c2]"><div><span className="text-xs font-semibold uppercase tracking-wider text-[#1769c2]">{s.tag}</span><h3 className="mt-1 text-lg font-semibold">{s.name}</h3></div><ArrowUpRight className="text-[#8b8b91] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={20}/></a>)}</div></div></section>
  <section className="mx-auto max-w-6xl px-6 py-16 md:px-12"><div className="rounded-3xl bg-[#e8f1fc] p-7 md:p-10"><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">MILYONCHU REDAKSİYASI</p><h2 className="mt-3 text-3xl font-semibold">Xəbər dərc etmək və analitika</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-[#34445a]">Növbəti mərhələdə idarəetmə paneli qurulacaq: başlıq, şəkil, kateqoriya, mənbə linki, dərc tarixi və məqalə mətni daxil edilərək xəbər yayımlanacaq. Avtomatik xəbər axını üçün RSS/API mənbələri server tərəfdə qoşulmalıdır. Bu versiyada redaksiya paneli və avtomatik sinxronizasiya hələ aktiv deyil.</p><div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#1769c2]"><Cpu size={18}/>Mənbə yoxlanışı və redaksiya təsdiqi prinsipi</div></div></section>
 </div>;
}
