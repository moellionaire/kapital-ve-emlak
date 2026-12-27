import { flushSync } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Sun, Moon, ChartNoAxesCombined, BriefcaseBusiness, Newspaper, Building2, DraftingCompass, UserRound, Calculator } from "lucide-react";
import { REVIEWED, SITE_NAME } from "@/content/site";
import { useLanguage, type Language } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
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
  const { t } = useLanguage();
  return (
    <Link to="/" className="brand-mark" aria-label={"MILYONCHU, " + t("home")}>
      <span className="brand-symbol">M<span>.</span></span>
      <span className="brand-name">MILYONCHU</span>
    </Link>
  );
}

function LanguageSelect() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className="language-select">
      <span className="sr-only">{t("language")}</span>
      <select aria-label={t("language")} value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
        <option value="az">AZ</option>
        <option value="en">EN</option>
        <option value="ru">RU</option>
      </select>
    </label>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-toggle" onClick={() => (document.startViewTransition ? document.startViewTransition(() => flushSync(toggleTheme)) : toggleTheme())} aria-label={nextLabel} title={nextLabel} aria-pressed={theme === "dark"}>
      {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span className="sr-only">{nextLabel}</span>
    </button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />
        <nav aria-label={t("navigation")} className="desktop-nav">
          {PRIMARY_NAV.map((item) => (
            <Link key={item.path} to={item.path} activeProps={{ className: "nav-active" }}>
              <item.Icon size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{t(item.key)}</span>
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <SearchDialog />
          <ThemeToggle />
          <LanguageSelect />
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu"
            aria-label={t(open ? "menuClose" : "menuOpen")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" ref={menuRef} className="mobile-nav" aria-label={t("navigation")}>
          {PRIMARY_NAV.map((item) => (
            <Link key={item.path} to={item.path} activeProps={{ className: "nav-active" }} onClick={closeMenu}>
              <item.Icon size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{t(item.key)}</span>
            </Link>
          ))}
          <Link to="/menbeler" onClick={closeMenu}>{t("sources")}</Link>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Logo />
          <p>{t("footerIntro")}</p>
        </div>
        <div>
          <span className="footer-label">{t("explore")}</span>
          {PRIMARY_NAV.map((item) => <Link key={item.path} to={item.path}>{t(item.key)}</Link>)}
        </div>
        <div>
          <span className="footer-label">{t("tools")}</span>
          <Link to="/kalkulyatorlar">{t("calculators")}</Link>
          <Link to="/dasinmaz-emlak" hash="ipoteka-kalkulyator">{t("mortgageCalc")}</Link>
          <Link to="/dasinmaz-emlak" hash="kalkulyator">{t("rentalYield")}</Link>
          <Link to="/investisiya" hash="layihe-tehlili">{t("projectAnalysis")}</Link>
          <Link to="/memarliq">{t("renovationCalc")}</Link>
          <Link to="/xeberler">{t("newsroom")}</Link>
          <Link to="/menbeler">{t("sources")}</Link>
        </div>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} {SITE_NAME}</span>
        <span>{t("reviewed")}: {REVIEWED}</span>
        <p>{t("disclaimerText")}</p>
      </div>
    </footer>
  );
}
