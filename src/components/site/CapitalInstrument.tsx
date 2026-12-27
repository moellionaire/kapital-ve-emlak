import { useState } from "react";
import { growthSeries } from "@/lib/finance";
import { formatAzn } from "@/lib/format";
import { useLanguage } from "@/lib/i18n";

const COPY = {
  az: { title: "Kapitalınız necə böyüyə bilər?", start: "Başlanğıc kapital", monthly: "Aylıq əlavə", rate: "İllik gəlirlilik (fərziyyə)", years: "Müddət, il", total: "Gələcək kapital", invested: "Yatırdığınız", gain: "Qazanc", note: "Aylıq mürəkkəb faiz. Nümunə hesablamadır, gəlir zəmanəti deyil; vergi və inflyasiya nəzərə alınmır." },
  en: { title: "How could your capital grow?", start: "Starting capital", monthly: "Monthly addition", rate: "Annual return (assumed)", years: "Term, years", total: "Future capital", invested: "You invest", gain: "Gain", note: "Compounded monthly. An illustration, not a guaranteed return; taxes and inflation are excluded." },
  ru: { title: "Как может расти ваш капитал?", start: "Начальный капитал", monthly: "Ежемесячный взнос", rate: "Годовая доходность (допущение)", years: "Срок, лет", total: "Будущий капитал", invested: "Ваши вложения", gain: "Прирост", note: "Ежемесячная капитализация. Это пример, а не гарантия дохода; налоги и инфляция не учтены." },
};

export function CapitalInstrument() {
  const { language } = useLanguage();
  const c = COPY[language as keyof typeof COPY] ?? COPY.az;
  const [v, setV] = useState({ start: 5000, monthly: 200, rate: 8, years: 10 });
  const data = growthSeries(v.start, v.monthly, v.rate, v.years);
  const last = data[data.length - 1]!;
  const max = Math.max(last.value, 1);
  const line = (key: "value" | "invested") =>
    data.map((d, i) => \`\${i ? "L" : "M"}\${(d.year / v.years) * 600},\${236 - (d[key] / max) * 220}\`).join(" ");
  const fields = [
    ["start", 0, 100000, 500], ["monthly", 0, 5000, 50], ["rate", 0, 20, 0.5], ["years", 1, 40, 1],
  ] as const;

  return (
    <section className="capital">
      <div className="capital-controls">
        <h2>{c.title}</h2>
        {fields.map(([key, min, to, step]) => (
          <label key={key}>
            <span>{c[key]}<b>{key === "rate" ? \`\${String(v.rate).replace(".", ",")}%\` : key === "years" ? v.years : formatAzn(v[key])}</b></span>
            <input type="range" min={min} max={to} step={step} value={v[key]} onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })} />
          </label>
        ))}
      </div>
      <div className="capital-result">
        <span>{c.total}</span>
        <output>{formatAzn(last.value)}</output>
        <svg viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
          <path className="capital-area" d={\`\${line("value")} L600,240 L0,240 Z\`} />
          <path className="capital-invested" d={line("invested")} />
          <path className="capital-line" d={line("value")} pathLength={1} />
        </svg>
        <dl>
          <div><dt>{c.invested}</dt><dd>{formatAzn(last.invested)}</dd></div>
          <div><dt>{c.gain}</dt><dd>{formatAzn(last.value - last.invested)}</dd></div>
        </dl>
        <p>{c.note}</p>
      </div>
    </section>
  );
}
