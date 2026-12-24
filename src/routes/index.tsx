import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, ChartNoAxesCombined, House, ShieldCheck, Newspaper, DraftingCompass } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { MortgageCalculator } from "@/components/calc/MortgageCalculator";
import { useLanguage } from "@/lib/i18n";
import { useLocalizedContent } from "@/lib/useLocalizedContent";

const TITLE = "MILYONCHU — maliyyə, investisiya və biznes platforması";
const DESCRIPTION = "İpoteka, daşınmaz əmlak, investisiya və biznes qərarlarını anlamaq və hesablamaq üçün interaktiv platforma.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const featureIcons = [House, Building2, ChartNoAxesCombined, ShieldCheck, ChartNoAxesCombined, Newspaper, DraftingCompass];
const features = [
  { eyebrow: "01 / İPOTEKA", title: "Evin dəyərini yox, qərarın tam xərcini görün.", copy: "Aylıq ödənişdən əlavə komissiya, sığorta və ümumi geri ödənişi də hesablayın.", cta: "İpotekanı araşdır", to: "/ipoteka", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "02 / DAŞINMAZ ƏMLAK", title: "Yaxşı əmlak rəqəmlərlə başlayır.", copy: "Lokasiya, alış qiyməti, təmir və kirayə gəlirini bir investisiya kimi qiymətləndirin.", cta: "Əmlaka bax", to: "/dasinmaz-emlak", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "03 / İNVESTİSİYA", title: "Kapitalınızı düşünülmüş şəkildə yönəldin.", copy: "Risk, gəlirlilik, NPV və IRR göstəricilərini sadə dildə anlayın.", cta: "İnvestisiyanı kəşf et", to: "/investisiya", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "04 / ŞİRKƏT", title: "Bir ideyanı dayanıqlı biznes modelinə çevirin.", copy: "Daşınmaz əmlak, idarəçilik və xidmətləri vahid sistemdə planlaşdırın.", cta: "Biznes modelini öyrən", to: "/sirket", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "05 / INVESTOR", title: "Kapitalınızı araşdırma ilə idarə edin.", copy: "Şəxsi investisiya izləmə siyahısı, şirkət təhlili və texnologiya trendləri.", cta: "Investor bölməsinə keç", to: "/investor", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "06 / NEWSROOM", title: "Bazarın və texnologiyanın nəbzini tutun.", copy: "Maliyyə xəbərləri, şirkət hesabatları və elmi-texnoloji yeniliklər.", cta: "Xəbərləri izlə", to: "/xeberler", image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "07 / DESIGN & PROPERTY", title: "Məkanı yenilə. Dəyərini artır.", copy: "Memarlıq, interyer, 3D vizualizasiya və Buy / Renovate / Sell modeli.", cta: "Dizayn studiyasını kəşf et", to: "/memarliq", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1500&q=85&auto=format&fit=crop", tone: "light" },
];

const homeCopy = {
  heroCta: "İpotekanızı hesablayın", explore: "Platformanı kəşf edin", index: "BİLİK / HESABLAMA / QƏRAR",
  introEyebrow: "BİLGİDƏN QƏRARA", calculatorEyebrow: "{copy.calculatorEyebrow}",
  calcTitle: "Rəqəmləri dəyişin. Nəticəni görün.", calcText: "{copy.calcText}",
  toolsEyebrow: "{copy.toolsEyebrow}", toolsTitle: "Qərar vermək üçün lazım olanlar.",
  tool1: "{copy.tool1}", tool2: "{copy.tool2}", tool3: "{copy.tool3}", tool4: "{copy.tool4}",
  endnote: "{copy.endnote}"
};
function Index() {
  const { t } = useLanguage();
  const copy = useLocalizedContent(homeCopy);
  const localizedFeatures = useLocalizedContent(features);
  return <div className="home-showcase">
    <section className="home-hero">
      <img src={hero.url} alt="Bakı sahilində müasir şəhər mənzərəsi" fetchPriority="high" />
      <div className="home-hero-shade" />
      <div className="home-hero-content">
        <span className="hero-eyebrow">MILYONCHU / AZƏRBAYCAN</span>
        <h1>{t("homeTitle")}</h1>
        <p>{t("homeSubtitle")}</p>
        <div className="hero-actions">
          <Link to="/ipoteka" hash="kalkulyator" className="pill-button pill-primary">{copy.heroCta} <ArrowRight size={17}/></Link>
          <a href="#keshf-et" className="pill-button pill-glass">{copy.explore}</a>
        </div>
      </div>
      <span className="hero-index">01 — 07&nbsp;&nbsp; {copy.index}</span>
    </section>

    <section className="intro-strip">
      <p className="section-eyebrow">{copy.introEyebrow}</p>
      <h2>{t("introTitle")}</h2>
      <p>{t("introText")}</p>
    </section>

    <section id="keshf-et" className="feature-stack">
      {localizedFeatures.map((f, i) => {
        const Icon = featureIcons[i]!;
        return <article key={f.to} className={`feature-panel feature-${f.tone}`}>
          <div className="feature-copy">
            <span className="section-eyebrow">{f.eyebrow}</span>
            <Icon className="feature-icon" strokeWidth={1.35}/>
            <h2>{f.title}</h2>
            <p>{f.copy}</p>
            <Link to={f.to} className="text-link">{f.cta} <ArrowRight size={17}/></Link>
          </div>
          <Link to={f.to} className="feature-image" aria-label={f.cta}>
            <img src={f.image} alt="" loading="lazy"/>
            <span className="image-corner-label">MILYONCHU&nbsp; / &nbsp;0{i+1}</span>
          </Link>
        </article>;
      })}
    </section>

    <section className="calculator-stage">
      <div className="calculator-heading">
        <span className="section-eyebrow">CANLI HESABLAMA / 01</span>
        <h2>{copy.calcTitle}</h2>
        <p>İlkin ödəniş, faiz və müddəti daxil edin. Kalkulyator nəticəni sizin üçün yeniləsin.</p>
      </div>
      <div className="calculator-surface"><MortgageCalculator /></div>
    </section>

    <section className="quick-tools">
      <div><span className="section-eyebrow">ALƏTLƏR VƏ İMKANLAR</span><h2>{copy.toolsTitle}</h2></div>
      <div className="tool-links">
        <Link to="/ipoteka" hash="muqayise"><span>01</span> Bank təkliflərini müqayisə et <ArrowRight/></Link>
        <Link to="/dasinmaz-emlak" hash="kalkulyator"><span>02</span> Kirayə gəlirliliyini hesabla <ArrowRight/></Link>
        <Link to="/investisiya" hash="layihe-tehlili"><span>03</span> NPV və IRR analizi apar <ArrowRight/></Link>
        <Link to="/menbeler"><span>04</span> Mənbələri və qeydləri yoxla <ArrowRight/></Link>
      </div>
    </section>
    <footer className="home-endnote"><span>QƏRARLARINIZ ÜÇÜN AÇIQ MƏLUMAT.</span><span>© MILYONCHU</span></footer>
  </div>;
}
