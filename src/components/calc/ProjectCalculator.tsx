import { useState } from "react";
import { projectSummary } from "@/lib/finance";
import { formatAzn, formatPct } from "@/lib/format";
import { BigStat, CalcShell, FieldGrid, NumberField, StatRow } from "./parts";

const SCENARIOS = [
  { name: "Pessimist", flow: 0.8, exit: 0.85 },
  { name: "Baza", flow: 1, exit: 1 },
  { name: "Optimist", flow: 1.2, exit: 1.15 },
] as const;

export function ProjectCalculator() {
  const [initial, setInitial] = useState(60000);
  const [flow, setFlow] = useState(5000);
  const [years, setYears] = useState(5);
  const [exit, setExit] = useState(70000);
  const [discount, setDiscount] = useState(10);

  const base = projectSummary({ initial, annualCashFlow: flow, years, exitValue: exit, discountPct: discount });
  const rows = SCENARIOS.map((s) => ({
    name: s.name,
    r: projectSummary({
      initial,
      annualCashFlow: flow * s.flow,
      years,
      exitValue: exit * s.exit,
      discountPct: discount,
    }),
  }));

  return (
    <CalcShell
      title="Layihə təhlili: NPV, IRR və ssenarilər"
      intro="İlkin investisiya, illik xalis pul axını və çıxış dəyəri ilə layihəni qiymətləndirin. Başlanğıc dəyərlər nümunədir."
      footnote="Pessimist ssenaridə illik pul axını 20%, çıxış dəyəri 15% azaldılır; optimist ssenaridə müvafiq olaraq 20% və 15% artırılır. Nəticələr proqnoz və ya tövsiyə deyil, daxil etdiyiniz fərziyyələrin riyazi nəticəsidir."
      inputs={
        <>
          <FieldGrid>
            <NumberField id="p-initial" label="İlkin investisiya" value={initial} onChange={setInitial} suffix="₼" hint="Alış, rəsmiləşdirmə, təmir daxil." />
            <NumberField id="p-flow" label="İllik xalis pul axını" value={flow} onChange={setFlow} suffix="₼" allowNegative hint="Bütün xərclərdən sonra." />
            <NumberField id="p-years" label="Saxlama müddəti" value={years} onChange={setYears} suffix="il" min={1} max={40} />
            <NumberField id="p-exit" label="Çıxış (satış) dəyəri" value={exit} onChange={setExit} suffix="₼" hint="Satış xərcləri çıxılmaqla." />
          </FieldGrid>
          <NumberField id="p-discount" label="Diskont dərəcəsi" value={discount} onChange={setDiscount} suffix="%" max={100} hint="Oxşar riskli alternativdən gözlədiyiniz illik gəlir." />
        </>
      }
      results={
        <>
          <BigStat
            label="NPV (baza ssenari)"
            value={formatAzn(base.npv)}
            sub={base.npv >= 0 ? "Layihə seçilmiş diskont dərəcəsini örtür." : "Layihə seçilmiş diskont dərəcəsini örtmür."}
          />
          <dl className="mt-6">
            <StatRow label="IRR (illik daxili gəlirlilik)" value={base.irr === null ? "—" : formatPct(base.irr)} strong testId="p-irr" />
            <StatRow label="ROI (bütün müddət üzrə)" value={formatPct(base.roi)} />
            <StatRow label="Cəmi daxil olan vəsait" value={formatAzn(base.totalIn)} />
          </dl>
          <p className="kicker mt-6 text-primary-foreground/70">Ssenari analizi</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-sm tabular-nums">
              <thead>
                <tr className="text-left text-primary-foreground/70">
                  <th className="py-2 pr-3 font-medium">Ssenari</th>
                  <th className="py-2 pr-3 text-right font-medium">NPV</th>
                  <th className="py-2 text-right font-medium">IRR</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name} className="border-t border-primary-foreground/15">
                    <td className="py-2.5 pr-3">{row.name}</td>
                    <td className="py-2.5 pr-3 text-right">{formatAzn(row.r.npv)}</td>
                    <td className="py-2.5 text-right">{row.r.irr === null ? "—" : formatPct(row.r.irr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}
