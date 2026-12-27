import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { mortgageSummary } from "@/lib/finance";
import { formatAzn, formatPct } from "@/lib/format";
import { useLocalizedContent } from "@/lib/useLocalizedContent";
import { BigStat, CalcShell, FieldGrid, NumberField, StatRow } from "./parts";

const labelsAz = { title:"İpoteka kalkulyatoru", intro:"Öz rəqəmlərinizi daxil edin. Nəticə dərhal yenilənir. Başlanğıc dəyərlər nümunədir, bank təklifi deyil.", price:"Əmlakın qiyməti", down:"İlkin ödəniş", rate:"İllik faiz", years:"Müddət", extras:"Əlavə aylıq xərclər", oneOff:"Birdəfəlik xərclər", payment:"Aylıq kredit ödənişi", loan:"Kredit məbləği", interest:"Ümumi faiz", repayment:"Ümumi geri ödəniş", upfront:"İlkin xərclər", totalCost:"Mənzilin ümumi dəyəri" };
export function MortgageCalculator() {
  const labels = useLocalizedContent(labelsAz);
  const [price, setPrice] = useState(150000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);
  const [extras, setExtras] = useState(60);
  const [oneOff, setOneOff] = useState(2500);

  const downPayment = (price * downPct) / 100;
  const r = mortgageSummary({
    price,
    downPayment,
    annualRatePct: rate,
    years,
    monthlyExtras: extras,
    oneOffCosts: oneOff,
  });
  const interestShare = r.totalRepayment > 0 ? (r.totalInterest / r.totalRepayment) * 100 : 0;

  return (
    <CalcShell
      title={labels.title}
      intro={labels.intro}
      footnote="Hesablama annuitet düsturuna əsaslanır. Bankın ödəniş cədvəli faizin hesablanma qaydasına, komissiya və sığortaya görə fərqlənə bilər. Faiz və limitləri rəsmi mənbədən yoxlayın."
      inputs={
        <>
          <NumberField id="m-price" label={labels.price} value={price} onChange={setPrice} suffix="₼" />
          <FieldGrid>
            <NumberField
              id="m-down-amount"
              label={labels.down}
              value={downPayment}
              onChange={(v) => setDownPct(price > 0 ? Math.min(100, (v / price) * 100) : 0)}
              suffix="₼"
            />
            <NumberField
              id="m-down-pct"
              label={labels.down}
              value={downPct}
              onChange={setDownPct}
              suffix="%"
              max={100}
            />
          </FieldGrid>
          <Slider
            aria-label="İlkin ödəniş faizi"
            value={[Math.round(downPct)]}
            min={0}
            max={90}
            step={1}
            onValueChange={(v) => setDownPct(v[0] ?? 0)}
          />
          <FieldGrid>
            <NumberField id="m-rate" label={labels.rate} value={rate} onChange={setRate} suffix="%" max={100} />
            <NumberField id="m-years" label={labels.years} value={years} onChange={setYears} suffix="il" min={1} max={40} />
          </FieldGrid>
          <Slider
            aria-label="Müddət (il)"
            value={[Math.round(years)]}
            min={1}
            max={30}
            step={1}
            onValueChange={(v) => setYears(v[0] ?? 1)}
          />
          <FieldGrid>
            <NumberField
              id="m-extras"
              label={labels.extras}
              value={extras}
              onChange={setExtras}
              suffix="₼"
              hint="Sığortanın aylıq payı, hesab xidməti və s."
            />
            <NumberField
              id="m-oneoff"
              label={labels.oneOff}
              value={oneOff}
              onChange={setOneOff}
              suffix="₼"
              hint="Komissiya, qiymətləndirmə, notariat, qeydiyyat."
            />
          </FieldGrid>
        </>
      }
      results={
        <>
          <BigStat
            label={labels.payment}
            value={formatAzn(r.payment)}
            sub={`Əlavə xərclərlə birlikdə: ${formatAzn(r.monthlyTotal)} / ay`}
          />
          <dl className="mt-6">
            <StatRow label={labels.loan} value={formatAzn(r.loan)} testId="m-loan" />
            <StatRow label={labels.interest} value={formatAzn(r.totalInterest)} testId="m-interest" />
            <StatRow label={labels.repayment} value={formatAzn(r.totalRepayment)} strong />
            <StatRow label={labels.upfront} value={formatAzn(r.upfront)} strong />
            <StatRow label={`Müddət üzrə əlavə xərclər (${r.months} ay)`} value={formatAzn(r.totalExtras)} />
            <StatRow label={labels.totalCost} value={formatAzn(r.totalCost)} />
          </dl>
          <div className="mt-6">
            <div className="flex h-2.5 overflow-hidden rounded-full bg-primary-foreground/15">
              <div className="bg-primary-foreground/80" style={{ width: `${100 - interestShare}%` }} />
              <div className="bg-olive-bright" style={{ width: `${interestShare}%` }} />
            </div>
            <p className="mt-2 text-xs text-primary-foreground/75">
              Geri ödənişin {formatPct(100 - interestShare, 0)}-i əsas borc, {formatPct(interestShare, 0)}-i faizdir.
            </p>
          </div>
        </>
      }
    />
  );
}
