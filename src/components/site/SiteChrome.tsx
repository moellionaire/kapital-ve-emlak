import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Search } from "lucide-react";
import { TOPICS } from "@/content";
import { DISCLAIMER, REVIEWED, SITE_NAME } from "@/content/site";
import { SearchDialog } from "./SearchDialog";

function Logo() {
  return <Link to="/" className="brand-mark" aria-label="Kapital və Əmlak ana səhifə">
    <span className="brand-symbol">K<span>.</span></span>
    <span className="brand-name">KAPİTAL <i>VƏ</i> ƏMLAK</span>
  </Link>;
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="site-header-inner">
      <Logo/>
      <nav aria-label="Əsas menyu" className="desktop-nav">
        {TOPICS.map(t=><Link key={t.path} to={t.path} activeProps={{className:"nav-active"}}>{t.title}</Link>)}
      </nav>
      <div className="header-actions"><SearchDialog/><button type="button" className="mobile-menu" aria-label={open?"Menyunu bağla":"Menyunu aç"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobil menyu">{TOPICS.map(t=><Link key={t.path} to={t.path} onClick={()=>setOpen(false)}>{t.number}<span>{t.title}</span></Link>)}<Link to="/menbeler" onClick={()=>setOpen(false)}>Mənbələr</Link></nav>}
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main"><div><Logo/><p>Kapital, daşınmaz əmlak və biznes qərarları üçün müstəqil bilik və hesablama platforması.</p></div>
      <div><span className="footer-label">KƏŞF EDİN</span>{TOPICS.map(t=><Link key={t.path} to={t.path}>{t.title}</Link>)}</div>
      <div><span className="footer-label">ALƏTLƏR</span><Link to="/ipoteka" hash="kalkulyator">İpoteka kalkulyatoru</Link><Link to="/dasinmaz-emlak" hash="kalkulyator">Kirayə gəlirliliyi</Link><Link to="/investisiya" hash="layihe-tehlili">NPV / IRR analizi</Link><Link to="/menbeler">Mənbələr və hüquqi qeyd</Link></div>
    </div>
    <div className="footer-legal"><span>© {new Date().getFullYear()} {SITE_NAME}</span><span>Məzmun nəzərdən keçirilib: {REVIEWED}</span><p>{DISCLAIMER}</p></div>
  </footer>;
}
