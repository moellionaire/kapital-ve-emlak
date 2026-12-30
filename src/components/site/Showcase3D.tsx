import type { PointerEvent } from "react";
import { useLanguage } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

type Item = { eyebrow: string; title: string; copy: string; cta: string; to: "/investisiya" | "/xeberler" | "/sirket" | "/dasinmaz-emlak" | "/memarliq" | "/investor"; image: string; tone?: "light" | "dark" };

export function Showcase3D({ items }: { items: Item[] }) {
  const { t } = useLanguage();
  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - b.left) / b.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - b.top) / b.height - 0.5));
  };

  return (
    <section className="show topic-editions" aria-label={t("explore")}>
      <div className="show-stage">
        {items.map((f) => (
          <article key={f.to} className="show-slide">
            <div className="show-copy">
              <span>{f.eyebrow}</span>
              <h2>{f.title}</h2>
              <p>{f.copy}</p>
              <Link to={f.to}>{f.cta}</Link>
            </div>
            <Link
              to={f.to}
              className="show-device"
              aria-label={f.cta}
              tabIndex={-1}
              onPointerMove={tilt}
              onPointerLeave={(e) => {
                e.currentTarget.style.setProperty("--mx", "0");
                e.currentTarget.style.setProperty("--my", "0");
              }}
            >
              <img src={f.image} alt="" loading="lazy" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
