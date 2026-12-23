import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Box } from "lucide-react";
import { TOPICS } from "@/content";
import { DISCLAIMER, REVIEWED, SITE_NAME } from "@/content/site";
import { SearchDialog } from "./SearchDialog";

function Logo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5 text-primary-foreground">
      <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-olive-bright font-display text-lg font-bold text-primary" aria-hidden>
        K
      </span>
      <span className="truncate font-display text-xl font-semibold">{SITE_NAME}</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <Logo />
        <nav aria-label="Əsas menyu" className="hidden justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {TOPICS.map((t) => (
              <li key={t.path}>
                <Link
                  to={t.path}
                  className="rounded-md px-3 py-2 text-[0.95rem] text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  activeProps={{ className: "bg-primary-foreground/10 text-olive-bright" }}
                >
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/studio" className="hidden items-center gap-1.5 rounded-md border border-primary-foreground/25 px-3 py-2 text-sm text-primary-foreground/85 hover:bg-primary-foreground/10 xl:inline-flex"><Box className="size-4" /> 3D Studio</Link>
          <SearchDialog />
          <button
            type="button"
            aria-label={open ? "Menyunu bağla" : "Menyunu aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md border border-primary-foreground/25 hover:bg-primary-foreground/10 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label="Mobil menyu" className="border-t border-primary-foreground/15 lg:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {TOPICS.map((t) => (
              <li key={t.path} className="border-b border-primary-foreground/10 last:border-0">
                <Link
                  to={t.path}
                  onClick={() => setOpen(false)}
                  className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline py-3.5"
                  activeProps={{ className: "text-olive-bright" }}
                >
                  <span className="text-sm tabular-nums text-olive-bright">{t.number}</span>
                  <span>
                    <span className="block font-display text-xl font-semibold">{t.title}</span>
                    <span className="block text-sm text-primary-foreground/70">{t.short}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/studio" onClick={() => setOpen(false)} className="block py-3.5 text-primary-foreground/80">3D Studio</Link>
            </li>
            <li>
              <Link to="/menbeler" onClick={() => setOpen(false)} className="block py-3.5 text-primary-foreground/80">
                Mənbələr və hüquqi qeyd
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="font-display text-2xl font-semibold">{SITE_NAME}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              İpoteka, daşınmaz əmlak, investisiya və şirkət quruluşu haqqında izahlı və interaktiv bələdçi.
            </p>
          </div>
          <nav aria-label="Bölmələr">
            <p className="kicker text-olive-bright">Bölmələr</p>
            <ul className="mt-3 space-y-2">
              {TOPICS.map((t) => (
                <li key={t.path}>
                  <Link to={t.path} className="text-primary-foreground/85 hover:text-olive-bright">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Alətlər">
            <p className="kicker text-olive-bright">Alətlər və qeydlər</p>
            <ul className="mt-3 space-y-2 text-primary-foreground/85">
              <li>
                <Link to="/ipoteka" hash="kalkulyator" className="hover:text-olive-bright">İpoteka kalkulyatoru</Link>
              </li>
              <li>
                <Link to="/dasinmaz-emlak" hash="kalkulyator" className="hover:text-olive-bright">Kirayə gəlirliliyi kalkulyatoru</Link>
              </li>
              <li>
                <Link to="/investisiya" hash="layihe-tehlili" className="hover:text-olive-bright">NPV və IRR hesablaması</Link>
              </li>
              <li>
                <Link to="/studio" className="hover:text-olive-bright">3D Studio</Link>
              </li>
              <li>
                <Link to="/menbeler" className="hover:text-olive-bright">Mənbələr və hüquqi qeyd</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-primary-foreground/15 pt-6">
          <p className="kicker text-olive-bright">Hüquqi qeyd</p>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-primary-foreground/70">{DISCLAIMER}</p>
          <p className="mt-4 text-xs text-primary-foreground/55">Məzmun son dəfə nəzərdən keçirilib: {REVIEWED}</p>
        </div>
      </div>
    </footer>
  );
}
