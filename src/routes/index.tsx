import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, ChartNoAxesCombined, House, ShieldCheck, Newspaper, DraftingCompass } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { MortgageCalculator } from "@/components/calc/MortgageCalculator";
import { useLanguage } from "@/lib/i18n";
import { useLocalizedContent } from "@/lib/useLocalizedContent";

const TITLE = "MILYONCHU — maliyyə, investisiya və biznes platforması";
const DESCRIPTION = "İnvestisiya, maliyyə, texnologiya, biznes və daşınmaz əmlak haqqında müstəqil araşdırma və bilik platforması.";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const featureIcons = [ChartNoAxesCombined, Newspaper, Building2, House, DraftingCompass, ShieldCheck, ChartNoAxesCombined];
const features = [
  { eyebrow: "01 / İNVESTİSİYA", title: "Kapitalı anla. Gələcəyi araşdır.", copy: "Səhm bazarları, şirkətlər, aktivlər, risk və uzunmüddətli investisiya strategiyaları haqqında.", cta: "İnvestisiyanı kəşf et", to: "/investisiya", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "02 / TEXNOLOGİYA & XƏBƏRLƏR", title: "Dəyişən dünyanı vaxtında izlə.", copy: "Süni intellekt, yarımkeçiricilər, enerji, kosmos və qlobal bazarlardan seçilmiş yeniliklər.", cta: "Xəbərləri izlə", to: "/xeberler", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "03 / BİZNES", title: "İdeyanı işləyən biznesə çevir.", copy: "Biznes modelləri, şirkətlərin idarə edilməsi, maliyyə planlaması və dayanıqlı inkişaf.", cta: "Biznes bölməsinə keç", to: "/sirket", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "04 / DAŞINMAZ ƏMLAK", title: "Əmlaka emosiyayla yox, analizlə bax.", copy: "Lokasiya, alış qiyməti, təmir, kirayə gəliri və investisiyanın real geri dönüşü.", cta: "Əmlakı araşdır", to: "/dasinmaz-emlak", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "05 / MEMARLIQ & DİZAYN", title: "Məkanı yenilə. Dəyərini artır.", copy: "Memarlıq, interyer, 3D vizualizasiya və Buy / Renovate / Sell yanaşması.", cta: "Dizayn studiyasını kəşf et", to: "/memarliq", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1500&q=85&auto=format&fit=crop", tone: "light" },
  { eyebrow: "06 / İPOTEKA & FƏRDİ MALİYYƏ", title: "Böyük qərarları rəqəmlərlə yoxla.", copy: "İpoteka şərtləri, aylıq ödəniş, ümumi xərc və şəxsi büdcə üçün praktik hesablamalar.", cta: "İpoteka alətlərinə bax", to: "/ipoteka", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1500&q=85&auto=format&fit=crop", tone: "dark" },
  { eyebrow: "07 / ŞƏXSİ İNVESTOR", title: "Araşdırmanı açıq paylaş.", copy: "İzləmə siyahısı, şirkət təhlilləri və texnologiya trendləri üzrə şəxsi qeydlər.", cta: "Investor bölməsinə keç", to: "/investor", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1500&q=85&auto=format&fit=crop", tone: "light" },
];

const homeCopy = {
  heroCta: "Platformanı kəşf et", explore: "Son xəbərlərə bax", index: "İNVESTİSİYA / TEXNOLOGİYA / BİZNES",
  introEyebrow: "BİLGİDƏN QƏRARA", calculatorEyebrow: "PRAKTİK ALƏT / İPOTEKA",
  calcTitle: "İpoteka qərarını bütün tərəfləri ilə qiymətləndirin.", calcText: "İlkin ödəniş, faiz və müddəti daxil edin. Aylıq ödənişi və ümumi maliyyə yükünü hesablayın.",
  toolsEyebrow: "ALƏTLƏR VƏ İMKANLAR", toolsTitle: "Qərar vermək üçün lazım olanlar.",
  tool1: "Bank təkliflərini müqayisə et", tool2: "Kirayə gəlirliliyini hesabla", tool3: "NPV və IRR analizi apar", tool4: "Mənbələri və qeydləri yoxla",
  endnote: "QƏRARLARINIZ ÜÇÜN AÇIQ MƏLUMAT."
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
          <a href="#keshf-et" className="pill-button pill-primary">{copy.heroCta} <ArrowRight size={17}/></a>
          <Link to="/xeberler" className="pill-button pill-glass">{copy.explore}</Link>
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
        <span className="section-eyebrow">{copy.calculatorEyebrow}</span>
        <h2>{copy.calcTitle}</h2>
        <p>{copy.calcText}</p>
      </div>
      <div className="calculator-surface"><MortgageCalculator /></div>
    </section>

    <section className="quick-tools">
      <div><span className="section-eyebrow">{copy.toolsEyebrow}</span><h2>{copy.toolsTitle}</h2></div>
      <div className="tool-links">
        <Link to="/ipoteka" hash="muqayise"><span>01</span> {copy.tool1} <ArrowRight/></Link>
        <Link to="/dasinmaz-emlak" hash="kalkulyator"><span>02</span> {copy.tool2} <ArrowRight/></Link>
        <Link to="/investisiya" hash="layihe-tehlili"><span>03</span> {copy.tool3} <ArrowRight/></Link>
        <Link to="/menbeler"><span>04</span> {copy.tool4} <ArrowRight/></Link>
      </div>
    </section>
    <footer className="home-endnote"><span>{copy.endnote}</span><span>© MILYONCHU</span></footer>
  </div>;
}
