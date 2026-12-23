import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { TOPICS } from "@/content";
import { DISCLAIMER, REVIEWED, SITE_NAME } from "@/content/site";
import { SearchDialog } from "./SearchDialog";

const EXTRA_NAV = [
  { path: "/investor", title: "Investor", number: "05" },
  { path: "/xeberler", title: "Xəbərlər", number: "06" },
  { path: "/memarliq", title: "Memarlıq & dizayn", number: "07" },
] as const;

function Logo() {
  return <Link to="/" className="brand-mark" aria-label="MILYONCHU ana səhifə">
    <span className="brand-symbol">M<span>.</span></span>
    <span className="brand-name">MILYONCHU</span>
  </Link>;
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="site-header-inner">
      <Logo/>
      <nav aria-label="Əsas menyu" className="desktop-nav">
        {TOPICS.map(t=><Link key={t.path} to={t.path} activeProps={{className:"nav-active"}}>{t.title}</Link>)}
        {EXTRA_NAV.map(t=><Link key={t.path} to={t.path} activeProps={{className:"nav-active"}}>{t.title}</Link>)}
      </nav>
      <div className="header-actions"><SearchDialog/><button type="button" className="mobile-menu" aria-label={open?"Menyunu bağla":"Menyunu aç"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button></div>
    </div>
    {open&&<nav className="mobile-nav" aria-label="Mobil menyu">{TOPICS.map(t=><Link key={t.path} to={t.path} onClick={()=>setOpen(false)}>{t.number}<span>{t.title}</span></Link>)}{EXTRA_NAV.map(t=><Link key={t.path} to={t.path} onClick={()=>setOpen(false)}>{t.number}<span>{t.title}</span></Link>)}<Link to="/menbeler" onClick={()=>setOpen(false)}>Mənbələr</Link></nav>}
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main"><div><Logo/><p>Maliyyə, investisiya, daşınmaz əmlak, memarlıq və texnologiya mövzularında inkişaf edən müstəqil platforma.</p></div>
      <div><span className="footer-label">KƏŞF EDİN</span>{TOPICS.map(t=><Link key={t.path} to={t.path}>{t.title}</Link>)}{EXTRA_NAV.map(t=><Link key={t.path} to={t.path}>{t.title}</Link>)}</div>
      <div><span className="footer-label">ALƏTLƏR</span><Link to="/ipoteka" hash="kalkulyator">İpoteka kalkulyatoru</Link><Link to="/dasinmaz-emlak" hash="kalkulyator">Kirayə gəlirliliyi</Link><Link to="/investisiya" hash="layihe-tehlili">NPV / IRR analizi</Link><Link to="/memarliq">Renovasiya kalkulyatoru</Link><Link to="/xeberler">Xəbər mərkəzi</Link><Link to="/menbeler">Mənbələr və hüquqi qeyd</Link></div>
    </div>
    <div className="footer-legal"><span>© {new Date().getFullYear()} {SITE_NAME}</span><span>Məzmun nəzərdən keçirilib: {REVIEWED}</span><p>{DISCLAIMER}</p></div>
  </footer>;
}
