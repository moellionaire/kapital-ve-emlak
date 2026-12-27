import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";

type Item = { eyebrow: string; title: string; copy: string; cta: string; to: "/investisiya" | "/xeberler" | "/sirket" | "/dasinmaz-emlak" | "/memarliq" | "/investor"; image: string; tone?: "light" | "dark" };

export function Showcase3D({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-3d");
    const slides = Array.from(el.querySelectorAll<HTMLElement>(".show-slide"));
    let frame = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    const readProgress = () => {
      const box = el.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      targetProgress = span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 0;
    };
    const paint = (progress: number) => {
      const p = progress * Math.max(0, slides.length - 1);
      slides.forEach((slide, i) => {
        const d = i - p;
        const distance = Math.min(1, Math.abs(d));
        slide.style.setProperty("--d", String(d));
        slide.style.setProperty("--a", String(distance));
        slide.inert = distance > 0.52;
      });
    };
    const animate = () => {
      currentProgress += (targetProgress - currentProgress) * 0.14;
      paint(currentProgress);
      if (Math.abs(targetProgress - currentProgress) > 0.001) {
        frame = requestAnimationFrame(animate);
      } else {
        currentProgress = targetProgress;
        paint(currentProgress);
        frame = 0;
      }
    };
    const onScroll = () => {
      readProgress();
      if (!frame) frame = requestAnimationFrame(animate);
    };
    readProgress();
    currentProgress = targetProgress;
    paint(currentProgress);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.classList.remove("is-3d");
      slides.forEach((s) => (s.inert = false));
    };
  }, [items.length]);

  const tilt = (e: PointerEvent<HTMLElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - b.left) / b.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - b.top) / b.height - 0.5));
  };

  return (
    <section id="keshf-et" ref={ref} className="show" aria-label="MILYONCHU əsas bölmələri" style={{ "--n": items.length } as CSSProperties}>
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
