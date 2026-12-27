import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { rentalSummary } from "@/lib/finance";
import { formatAzn, formatPct, formatRatio } from "@/lib/format";
import { cn } from "@/lib/utils";
import { BigStat, CalcShell, FieldGrid, NumberField, StatRow } from "./parts";

export const COVERAGE_TARGET = 1.2;

export function coverageVerdict(coverage: number): { tone: "bad" | "mid" | "good"; text: string } {
  if (coverage < 1) return { tone: "bad", text: "Xalis kirayə ipoteka ödənişini örtmür – fərqi öz gəlirinizdən ödəyəcəksiniz." };
  if (coverage < COVERAGE_TARGET)
    return { tone: "mid", text: "Xalis kirayə ödənişi örtür, lakin 1,2x ehtiyatlı orientirindən aşağıdır – ehtiyat payı azdır." };
  return { tone: "good", text: "Nisbət 1,2x ehtiyatlı orientirindən yuxarıdır. Bu, zəmanət deyil: uzun boş qalma və ya böyük təmir nəticəni dəyişə bilər." };
}

export function RentalCalculator() {
  const [price, setPrice] = useState(150000);
  const [equity, setEquity] = useState(45000);
  const [rent, setRent] = useState(900);
  const [vacancy, setVacancy] = useState(8);
  const [tax, setTax] = useState(10);
  const [maintenance, setMaintenance] = useState(8);
  const [management, setManagement] = useState(8);
  const [other, setOther] = useState(20);
  const [hasMortgage, setHasMortgage] = useState(true);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);

  const r = rentalSummary({
    price,
    equity: hasMortgage ? Math.min(equity, price) : price,
    monthlyRent: rent,
    vacancyPct: vacancy,
    taxPct: tax,
    maintenancePct: maintenance,
    managementPct: management,
    otherMonthly: other,
    mortgage: hasMortgage ? { annualRatePct: rate, years } : null,
  });
  const verdict = r.coverage === null ? null : coverageVerdict(r.coverage);
  const gauge = r.coverage === null ? 0 : Math.max(0, Math.min(100, (r.coverage / 2) * 100));

  return (
    <CalcShell
      title="Kirayə gəlirliliyi kalkulyatoru"
      intro="Ümumi kirayədən bütün xərcləri çıxıb xalis gəliri, gəlirliliyi və ipoteka ödənişi ilə nisbəti göstərir. Başlanğıc dəyərlər nümunədir."
      footnote="Vergi faizi nümunədir – qüvvədə olan dərəcəni Dövlət Vergi Xidmətindən yoxlayın. 1,2x ehtiyatlı orientirdir, gəlir zəmanəti deyil. Hesablama dəyər artımını və satış xərclərini nəzərə almır."
      inputs={
        <>
          <FieldGrid>
            <NumberField id="r-price" label="Alış qiyməti" value={price} onChange={setPrice} suffix="₼" />
            <NumberField id="r-rent" label="Aylıq kirayə (ümumi)" value={rent} onChange={setRent} suffix="₼" />
          </FieldGrid>
          <FieldGrid>
            <NumberField id="r-vacancy" label="Boş qalma" value={vacancy} onChange={setVacancy} suffix="%" max={100} hint="İldə bir boş ay ≈ 8%." />
            <NumberField id="r-tax" label="Vergi" value={tax} onChange={setTax} suffix="%" max={100} hint="Yığılan kirayənin faizi." />
            <NumberField id="r-maint" label="Təmir / ehtiyat" value={maintenance} onChange={setMaintenance} suffix="%" max={100} hint="Aylıq kirayənin faizi." />
            <NumberField id="r-mgmt" label="İdarəetmə" value={management} onChange={setManagement} suffix="%" max={100} hint="Yığılan kirayənin faizi." />
          </FieldGrid>
          <NumberField id="r-other" label="Digər aylıq xərclər" value={other} onChange={setOther} suffix="₼" hint="Sığorta, bina haqqı və s." />
          <div className="rounded-md border border-border bg-background p-4">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="r-has-mortgage" className="text-sm font-semibold">
                İpoteka ilə alınır
              </Label>
              <Switch id="r-has-mortgage" checked={hasMortgage} onCheckedChange={setHasMortgage} />
            </div>
            {hasMortgage ? (
              <div className="mt-4 space-y-4">
                <NumberField
                  id="r-equity"
                  label="İlkin kapital (öz vəsait)"
                  value={equity}
                  onChange={setEquity}
                  suffix="₼"
                  max={price}
                  hint="İlkin ödəniş və alış zamanı qoyduğunuz digər vəsait."
                />
                <FieldGrid>
                  <NumberField id="r-rate" label="İllik faiz" value={rate} onChange={setRate} suffix="%" max={100} />
                  <NumberField id="r-years" label="Müddət" value={years} onChange={setYears} suffix="il" min={1} max={40} />
                </FieldGrid>
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                İpotekasız hesablamada ilkin kapital alış qiymətinə bərabər götürülür.
              </p>
            )}
          </div>
        </>
      }
      results={
        <>
          <BigStat
            label="Xalis aylıq gəlir (net rent)"
            value={formatAzn(r.netMonthly)}
            sub={`Ümumi kirayə ${formatAzn(rent)} – xərclər və boş qalma ${formatAzn(rent - r.netMonthly)}`}
          />
          <dl className="mt-6">
            <StatRow label="İllik xalis gəlirlilik (net yield)" value={formatPct(r.netYield)} strong testId="r-net-yield" />
            <StatRow label="Ümumi gəlirlilik (gross yield) – müqayisə üçün" value={formatPct(r.grossYield)} />
            <StatRow label="Cash-on-cash return" value={formatPct(r.cashOnCash)} strong testId="r-coc" />
            {hasMortgage ? (
              <>
                <StatRow label="Aylıq ipoteka ödənişi" value={formatAzn(r.mortgagePayment)} />
                <StatRow
                  label="Aylıq fərq (xalis kirayə − ipoteka)"
                  value={`${r.monthlyDifference > 0 ? "+" : ""}${formatAzn(r.monthlyDifference)}`}
                  strong
                  testId="r-diff"
                />
              </>
            ) : null}
          </dl>

          {r.coverage !== null && verdict ? (
            <div className="mt-6 rounded-md border border-primary-foreground/20 p-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="kicker text-primary-foreground/70">Net rent / mortgage payment</p>
                <p className="font-display text-3xl font-semibold tabular-nums" data-testid="r-coverage">
                  {formatRatio(r.coverage)}
                </p>
              </div>
              <div className="relative mt-3 h-2.5 rounded-full bg-primary-foreground/15">
                <div
                  className={cn(
                    "h-full rounded-full",
                    verdict.tone === "good" ? "bg-olive-bright" : verdict.tone === "mid" ? "bg-warn-soft" : "bg-destructive",
                  )}
                  style={{ width: `${gauge}%` }}
                />
                <span className="absolute -top-1 h-4.5 w-0.5 bg-primary-foreground" style={{ left: "60%" }} aria-hidden />
              </div>
              <p className="mt-1 text-right text-[0.7rem] text-primary-foreground/70" style={{ paddingRight: "34%" }}>
                1,2x orientir
              </p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90">{verdict.text}</p>
            </div>
          ) : null}

          <div className="mt-6">
            <p className="kicker text-primary-foreground/70">Aylıq xərclərin bölgüsü</p>
            <dl className="mt-1 text-sm">
              <StatRow label="Boş qalma itkisi" value={formatAzn(r.vacancyLoss)} />
              <StatRow label="Vergi" value={formatAzn(r.tax)} />
              <StatRow label="Təmir / ehtiyat" value={formatAzn(r.maintenance)} />
              <StatRow label="İdarəetmə" value={formatAzn(r.management)} />
              <StatRow label="Digər" value={formatAzn(other)} />
            </dl>
          </div>
        </>
      }
    />
  );
}
