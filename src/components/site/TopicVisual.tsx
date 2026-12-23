import { useState } from "react";
import { ArrowUpRight, BedDouble, Building2, ChartNoAxesCombined, Home, Sofa } from "lucide-react";
import type { Topic } from "@/content/types";

const variants = {
  "/ipoteka": [
    { label: "Mənzil", caption: "Mənzil seçimi və ilkin ödəniş", value: "Mənzil dəyəri", amount: "180 000 ₼" },
    { label: "Aylıq ödəniş", caption: "Büdcəyə uyğun ödəniş ssenarisi", value: "Nümunə ödəniş", amount: "1 080 ₼" },
    { label: "Mülkiyyət", caption: "Mərhələli şəkildə öz evinizə", value: "İlkin ödəniş", amount: "36 000 ₼" },
  ],
  "/dasinmaz-emlak": [
    { label: "Skandinaviya", caption: "Açıq palıd, təbii işıq və sakit tonlar", value: "2 otaqlı plan", amount: "74 m²" },
    { label: "Minimal", caption: "Təmiz xətlər və funksional saxlama", value: "2 otaqlı plan", amount: "68 m²" },
    { label: "Japandi", caption: "Təbii teksturalar və yumşaq kontrast", value: "3 otaqlı plan", amount: "92 m²" },
  ],
  "/investisiya": [
    { label: "Balanslı", caption: "Artım və risk arasında tarazlıq", value: "Nümunə bölgü", amount: "60 / 30 / 10" },
    { label: "Artım", caption: "Uzunmüddətli kapital artımı fokuslu", value: "Nümunə bölgü", amount: "75 / 15 / 10" },
    { label: "Mühafizəkar", caption: "Daha aşağı dəyişkənlik hədəfi", value: "Nümunə bölgü", amount: "35 / 55 / 10" },
  ],
  "/sirket": [
    { label: "İnkişaf", caption: "Torpaq, layihə və tikinti mərhələləri", value: "Model", amount: "01 → 04" },
    { label: "İdarəetmə", caption: "İcarə, xidmət və əmlak idarəçiliyi", value: "Model", amount: "01 → 03" },
    { label: "İnvestisiya", caption: "Kapitalın layihələr arasında bölgüsü", value: "Model", amount: "01 → 05" },
  ],
} as const;

function ApartmentIllustration({ variant }: { variant: number }) {
  const wall = ["#e9e1d2", "#ddd8cc", "#e8ddc9"][variant] ?? "#e9e1d2";
  const floor = ["#b88d61", "#9b9b91", "#b29b7e"][variant] ?? "#b88d61";
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="İzometrik mənzil interyerinin 3D illüstrasiyası" className="visual-svg">
      <defs>
        <linearGradient id="floorGlow" x1="0" y1="0" x2="1" y2="1"><stop stopColor={floor}/><stop offset="1" stopColor="#66513e"/></linearGradient>
        <linearGradient id="wallGlow" x1="0" y1="0" x2="0" y2="1"><stop stopColor={wall}/><stop offset="1" stopColor="#bdb5a7"/></linearGradient>
        <filter id="softShadow"><feGaussianBlur stdDeviation="7"/></filter>
      </defs>
      <ellipse cx="280" cy="300" rx="205" ry="28" fill="#142536" opacity=".13" filter="url(#softShadow)"/>
      <path d="M75 210 270 95 490 210 292 328Z" fill="url(#floorGlow)" stroke="#6f5946" strokeWidth="2"/>
      <path d="M75 210 75 95 270 0 270 95Z" fill="#f4eee3" opacity=".88" transform="translate(0 115)"/>
      <path d="M270 95 490 210 490 92 270 0Z" fill="url(#wallGlow)" stroke="#c6bdad" strokeWidth="2" transform="translate(0 115)"/>
      <path d="M75 210 270 95 270 210 75 325Z" fill="#d9d0c1" stroke="#c6bdad" strokeWidth="2"/>
      <path d="M270 95 490 210 490 325 270 210Z" fill="#c9c0b1" stroke="#b9b0a2" strokeWidth="2"/>
      <path d="M105 211 270 115 270 200 105 296Z" fill="#a9c4c5" stroke="#f5f0e7" strokeWidth="7"/>
      <path d="M125 220 255 145 255 193 125 268Z" fill="#d8e5df" opacity=".55"/>
      <path d="M294 140 450 222 450 281 294 199Z" fill="#e9e0d2" stroke="#b7ad9f" strokeWidth="2"/>
      <path d="M300 141 445 217 445 232 300 156Z" fill="#f7f3ea"/>
      <path d="M310 214 388 255 388 278 310 237Z" fill="#7e8d7b"/>
      <path d="M310 214 388 255 388 268 310 227Z" fill="#a9b59c"/>
      <path d="M322 200 373 228 373 248 322 221Z" fill="#d6c3a7"/>
      <path d="M337 191 350 198 350 226 337 219Z" fill="#f1e7d7"/>
      <path d="M352 199 366 207 366 235 352 227Z" fill="#f1e7d7"/>
      <path d="M165 276 218 245 269 274 216 305Z" fill="#e8dfd0"/>
      <path d="M165 276 165 291 216 321 216 305Z" fill="#b9a992"/>
      <path d="M216 305 269 274 269 289 216 321Z" fill="#9f8b73"/>
      <path d="M177 267 218 243 258 266 217 290Z" fill="#d6c7b2"/>
      <path d="M183 261 218 241 251 260 216 280Z" fill="#f2eee5"/>
      <path d="M415 173 434 183 434 221 415 211Z" fill="#718b83"/>
      <path d="M421 169 427 172 427 205 421 202Z" fill="#d9e7d9"/>
      <path d="M88 207 270 101 270 114 88 220Z" fill="#f6f0e5" opacity=".7"/>
      <path d="M270 101 477 209 477 222 270 114Z" fill="#f6f0e5" opacity=".55"/>
      <circle cx="450" cy="88" r="26" fill="#d9c08d" opacity=".22"/>
      <path d="M450 65v46M427 88h46" stroke="#d4b77d" strokeWidth="1.5" opacity=".65"/>
    </svg>
  );
}

function InvestmentIllustration() {
  return <svg viewBox="0 0 560 360" role="img" aria-label="İnvestisiya portfelinin izahlı 3D qrafik illüstrasiyası" className="visual-svg">
    <ellipse cx="285" cy="300" rx="190" ry="25" fill="#142536" opacity=".12"/>
    <path d="M90 245 280 135 485 250 290 360Z" fill="#e6e1d6"/>
    <path d="M90 245 90 260 290 375 290 360Z" fill="#c3b9a7"/>
    <path d="M290 360 485 250 485 266 290 375Z" fill="#a99f90"/>
    <path d="M150 228 150 165 210 130 210 193Z" fill="#748a72"/>
    <path d="M210 193 270 227 270 164 210 130Z" fill="#526b57"/>
    <path d="M270 227 330 193 330 130 270 164Z" fill="#8da18a"/>
    <path d="M210 130 270 96 330 130 270 164Z" fill="#b7c4a9"/>
    <path d="M255 155 255 92 315 58 315 121Z" fill="#d2b77e"/>
    <path d="M315 121 375 155 375 92 315 58Z" fill="#b28d55"/>
    <path d="M375 155 435 121 435 58 375 92Z" fill="#e0c997"/>
    <path d="M315 58 375 24 435 58 375 92Z" fill="#f0dfb6"/>
    <path d="M145 250 210 212 265 243" fill="none" stroke="#314a5d" strokeWidth="4" strokeLinecap="round"/>
    <path d="m245 243 20 0-8-18" fill="none" stroke="#314a5d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M340 205 400 170 455 201" fill="none" stroke="#8c754d" strokeWidth="4" strokeLinecap="round"/>
    <path d="m436 182 19 19-25 2" fill="none" stroke="#8c754d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function BusinessIllustration() {
  return <svg viewBox="0 0 560 360" role="img" aria-label="Daşınmaz əmlak biznes modelinin izometrik illüstrasiyası" className="visual-svg">
    <ellipse cx="280" cy="302" rx="210" ry="28" fill="#142536" opacity=".12"/>
    <path d="M60 225 275 102 505 230 290 355Z" fill="#e6e0d4"/>
    <path d="M60 225 60 240 290 370 290 355Z" fill="#c5bcad"/>
    <path d="M290 355 505 230 505 245 290 370Z" fill="#a9a091"/>
    <path d="M125 208 125 110 205 64 205 162Z" fill="#d8d0c1"/>
    <path d="M205 162 285 207 285 109 205 64Z" fill="#b9b0a1"/>
    <path d="M125 110 205 64 285 109 205 155Z" fill="#f1eadd"/>
    <path d="M145 120 180 100 180 145 145 165Z" fill="#91afb0"/>
    <path d="M220 120 255 140 255 177 220 157Z" fill="#8fa9a6"/>
    <path d="M300 220 300 148 365 110 365 182Z" fill="#aab49e"/>
    <path d="M365 182 430 220 430 148 365 110Z" fill="#7f927c"/>
    <path d="M300 148 365 110 430 148 365 186Z" fill="#d6dfcc"/>
    <path d="M320 157 345 143 345 177 320 192Z" fill="#dce7e0"/>
    <path d="M378 158 408 176 408 207 378 190Z" fill="#dce7e0"/>
    <path d="M220 236 258 214 296 236 258 258Z" fill="#c2a579"/>
    <path d="M220 236 220 262 258 284 258 258Z" fill="#987d5d"/>
    <path d="M258 258 296 236 296 262 258 284Z" fill="#806b53"/>
    <path d="M155 220 188 201 220 220" fill="none" stroke="#71866e" strokeWidth="5" strokeLinecap="round"/>
    <path d="M188 201v-22" stroke="#71866e" strokeWidth="5" strokeLinecap="round"/>
  </svg>;
}

export function TopicVisual({ topic }: { topic: Topic }) {
  const options = variants[topic.path as keyof typeof variants] ?? variants["/ipoteka"];
  const [active, setActive] = useState(0);
  const current = options[active]!;
  const isProperty = topic.path === "/dasinmaz-emlak";
  const isInvestment = topic.path === "/investisiya";
  const isCompany = topic.path === "/sirket";
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14" aria-label={`${topic.title} vizual nümunələri`}>
      <div className="visual-panel overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid items-center lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[250px] overflow-hidden bg-[linear-gradient(145deg,#f2eee5,#e1e7df)] p-4 sm:min-h-[340px] sm:p-7">
            <div className="visual-orb visual-orb-one" />
            <div className="visual-orb visual-orb-two" />
            {isProperty ? <ApartmentIllustration variant={active} /> : isInvestment ? <InvestmentIllustration /> : isCompany ? <BusinessIllustration /> : <ApartmentIllustration variant={active} />}
            <span className="absolute bottom-4 left-5 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-xs font-semibold tracking-wide text-slate-700 backdrop-blur">3D vizual nümunə</span>
          </div>
          <div className="p-6 sm:p-9 lg:p-10">
            <p className="kicker text-olive">Mövzunu vizual kəşf et</p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{isProperty ? "Məkan, plan və üslub" : isInvestment ? "Kapitalın hərəkətini anla" : isCompany ? "Əmlak biznesinin ekosistemi" : "Ev sahibi olmağa gedən yol"}</h2>
            <p className="mt-3 max-w-lg text-muted-foreground">{current.caption}. Bu vizuallar izahlı nümunələrdir, bazar qiyməti və ya gəlir vədi deyil.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Vizual ssenarilər">
              {options.map((item, index) => <button key={item.label} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`visual-chip ${active === index ? "visual-chip-active" : ""}`}>{item.label}</button>)}
            </div>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-border pt-5">
              <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{current.value}</p><p className="mt-1 font-display text-3xl font-semibold text-foreground">{current.amount}</p></div>
              <span className="grid size-11 place-items-center rounded-full bg-olive-soft text-olive"><ArrowUpRight className="size-5" /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
