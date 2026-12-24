import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChartNoAxesCombined, BriefcaseBusiness, Newspaper, Building2, DraftingCompass, UserRound, Calculator } from "lucide-react";
import { REVIEWED, SITE_NAME } from "@/content/site";
import { useLanguage, type Language } from "@/lib/i18n";
import { SearchDialog } from "./SearchDialog";

const PRIMARY_NAV = [
  { path: "/investisiya", key: "investing", Icon: ChartNoAxesCombined },
  { path: "/sirket", key: "company", Icon: BriefcaseBusiness },
  { path: "/xeberler", key: "news", Icon: Newspaper },
  { path: "/dasinmaz-emlak", key: "property", Icon: Building2 },
  { path: "/memarliq", key: "architecture", Icon: DraftingCompass },
  { path: "/investor", key: "investor", Icon: UserRound },
  { path: "/kalkulyatorlar", key: "calculators", Icon: Calculator },
] as const;

function Logo() {
  return <Link to="/" className="brand-mark" aria-label="MILYONCHU home">
    <span className="brand-symbol">M<span>.</span></span>
    <span className="brand-name">MILYONCHU</span>
  </Link>;
}

function LanguageSelect() {
  const { language, setLanguage, t } = useLanguage();
  return <label className="language-select" aria-label={t("language")}>
    <span className="sr-only">{t("language")}</span>
    <select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
      <option value="az">AZ</option><option value="en">EN</option><option value="ru">RU</option>
    </select>
  </label>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  return <header className="site-header">
    <div className="site-header-inner">
      <Logo/>
      <nav aria-label="Main navigation" className="desktop-nav">
        {PRIMARY_NAV.map(item=><Link key={item.path} to={item.path} activeProps={{className:"nav-active"}}><item.Icon size={14} strokeWidth={1.7} aria-hidden="true"/><span>{t(item.key)}</span></Link>)}
      </nav>
      <div className="header-actions"><SearchDialog/><LanguageSelect/><button type="button" className="mobile-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{PRIMARY_NAV.map(item=><Link key={item.path} to={item.path} onClick={()=>setOpen(false)}><item.Icon size={16} strokeWidth={1.7}/><span>{t(item.key)}</span></Link>)}<Link to="/menbeler" onClick={()=>setOpen(false)}>{t("sources")}</Link></nav>}
  </header>;
}

export function SiteFooter() {
  const { t } = useLanguage();
  return <footer className="site-footer">
    <div className="footer-main"><div><Logo/><p>{t("footerIntro")}</p></div>
      <div><span className="footer-label">{t("explore")}</span>{PRIMARY_NAV.map(item=><Link key={item.path} to={item.path}>{t(item.key)}</Link>)}</div>
      <div><span className="footer-label">{t("tools")}</span><Link to="/kalkulyatorlar">{t("calculators")}</Link><Link to="/dasinmaz-emlak" hash="ipoteka-kalkulyator">{t("mortgageCalc")}</Link><Link to="/dasinmaz-emlak" hash="kalkulyator">{t("rentalYield")}</Link><Link to="/investisiya" hash="layihe-tehlili">{t("projectAnalysis")}</Link><Link to="/memarliq">{t("renovationCalc")}</Link><Link to="/xeberler">{t("newsroom")}</Link><Link to="/menbeler">{t("sources")}</Link></div>
    </div>
    <div className="footer-legal"><span>© {new Date().getFullYear()} {SITE_NAME}</span><span>{t("reviewed")}: {REVIEWED}</span><p>{t("disclaimerText")}</p></div>
  </footer>;
}
