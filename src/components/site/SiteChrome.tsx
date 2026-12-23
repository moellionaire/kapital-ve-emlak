import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { TOPICS } from "@/content";
import { DISCLAIMER, REVIEWED, SITE_NAME } from "@/content/site";
import { useLanguage, type Language } from "@/lib/i18n";
import { SearchDialog } from "./SearchDialog";

const EXTRA_NAV = [
  { path: "/investor", key: "investor", number: "05" },
  { path: "/xeberler", key: "news", number: "06" },
  { path: "/memarliq", key: "architecture", number: "07" },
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
        {TOPICS.map((topic, index) => {
          const keys = ["mortgage", "property", "investing", "company"] as const;
          return <Link key={topic.path} to={topic.path} activeProps={{className:"nav-active"}}>{t(keys[index] ?? "home")}</Link>;
        })}
        {EXTRA_NAV.map(item=><Link key={item.path} to={item.path} activeProps={{className:"nav-active"}}>{t(item.key)}</Link>)}
      </nav>
      <div className="header-actions"><SearchDialog/><LanguageSelect/><button type="button" className="mobile-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobile navigation">{TOPICS.map((topic,index)=>{const keys=["mortgage","property","investing","company"] as const;return <Link key={topic.path} to={topic.path} onClick={()=>setOpen(false)}>{"0"+(index+1)}<span>{t(keys[index] ?? "home")}</span></Link>;})}{EXTRA_NAV.map(item=><Link key={item.path} to={item.path} onClick={()=>setOpen(false)}>{item.number}<span>{t(item.key)}</span></Link>)}<Link to="/menbeler" onClick={()=>setOpen(false)}>{t("sources")}</Link></nav>}
  </header>;
}

export function SiteFooter() {
  const { t } = useLanguage();
  return <footer className="site-footer">
    <div className="footer-main"><div><Logo/><p>{t("footerIntro")}</p></div>
      <div><span className="footer-label">{t("explore")}</span>{TOPICS.map((topic,index)=>{const keys=["mortgage","property","investing","company"] as const;return <Link key={topic.path} to={topic.path}>{t(keys[index] ?? "home")}</Link>;})}{EXTRA_NAV.map(item=><Link key={item.path} to={item.path}>{t(item.key)}</Link>)}</div>
      <div><span className="footer-label">{t("tools")}</span><Link to="/ipoteka" hash="kalkulyator">{t("mortgageCalc")}</Link><Link to="/dasinmaz-emlak" hash="kalkulyator">{t("rentalYield")}</Link><Link to="/investisiya" hash="layihe-tehlili">{t("projectAnalysis")}</Link><Link to="/memarliq">{t("renovationCalc")}</Link><Link to="/xeberler">{t("newsroom")}</Link><Link to="/menbeler">{t("sources")}</Link></div>
    </div>
    <div className="footer-legal"><span>© {new Date().getFullYear()} {SITE_NAME}</span><span>{t("reviewed")}: {REVIEWED}</span><p>{DISCLAIMER}</p></div>
  </footer>;
}
