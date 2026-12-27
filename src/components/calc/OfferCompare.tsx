import { useState } from "react";
import { annuityPayment } from "@/lib/finance";
import { formatAzn } from "@/lib/format";
import { cn } from "@/lib/utils";
import { FieldGrid, NumberField } from "./parts";

interface Offer {
  rate: number;
  years: number;
  feePct: number;
  monthly: number;
}

function cost(loan: number, o: Offer) {
  const months = Math.round(o.years * 12);
  const payment = annuityPayment(loan, o.rate, months);
  const fee = (loan * o.feePct) / 100;
  const interest = Math.max(0, payment * months - loan);
  return { payment, fee, total: interest + fee + o.monthly * months, monthlyAll: payment + o.monthly };
}

export function OfferCompare() {
  const [loan, setLoan] = useState(120000);
  const [a, setA] = useState<Offer>({ rate: 8, years: 20, feePct: 1, monthly: 40 });
  const [b, setB] = useState<Offer>({ rate: 7.5, years: 20, feePct: 3, monthly: 75 });
  const ca = cost(loan, a);
  const cb = cost(loan, b);
  const diff = Math.abs(ca.total - cb.total);
  const cheaper = ca.total === cb.total ? null : ca.total < cb.total ? "A" : "B";

  const column = (name: "A" | "B", o: Offer, set: (o: Offer) => void, c: ReturnType<typeof cost>) => (
    <div
      className={cn(
        "rounded-md border p-4 sm:p-5",
        cheaper === name ? "border-olive bg-olive-soft" : "border-border bg-background",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h4 className="text-xl font-semibold">Təklif {name}</h4>
        {cheaper === name ? (
          <span className="kicker rounded-sm bg-olive px-2 py-1 text-olive-foreground">Daha ucuz</span>
        ) : null}
      </div>
      <div className="mt-4 space-y-4">
        <FieldGrid>
          <NumberField id={`o-${name}-rate`} label="İllik faiz" value={o.rate} onChange={(v) => set({ ...o, rate: v })} suffix="%" max={100} />
          <NumberField id={`o-${name}-years`} label="Müddət" value={o.years} onChange={(v) => set({ ...o, years: v })} suffix="il" min={1} max={40} />
          <NumberField id={`o-${name}-fee`} label="Birdəfəlik komissiya" value={o.feePct} onChange={(v) => set({ ...o, feePct: v })} suffix="%" max={100} />
          <NumberField id={`o-${name}-monthly`} label="Aylıq sığorta və xidmət" value={o.monthly} onChange={(v) => set({ ...o, monthly: v })} suffix="₼" />
        </FieldGrid>
      </div>
      <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Aylıq kredit ödənişi</dt>
          <dd className="font-semibold tabular-nums">{formatAzn(c.payment)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Aylıq cəmi</dt>
          <dd className="font-semibold tabular-nums">{formatAzn(c.monthlyAll)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Birdəfəlik komissiya</dt>
          <dd className="font-semibold tabular-nums">{formatAzn(c.fee)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border pt-2 text-base">
          <dt>Kreditin ümumi xərci</dt>
          <dd className="font-display text-xl font-semibold tabular-nums" data-testid={`offer-${name}-total`}>
            {formatAzn(c.total)}
          </dd>
        </div>
      </dl>
    </div>
  );

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-soft sm:p-7">
      <span className="kicker inline-block rounded-sm bg-olive-soft px-2 py-1 text-olive">Nümunə hesablaması</span>
      <h3 className="mt-3 text-2xl font-semibold">İki təklifi müqayisə edin</h3>
      <p className="mt-2 max-w-2xl text-[0.95rem] text-muted-foreground">
        Banklardan aldığınız iki real təklifin şərtlərini daxil edin. Başlanğıc rəqəmlər uydurma nümunədir və heç bir banka aid deyil.
      </p>
      <div className="mt-5 max-w-xs">
        <NumberField id="o-loan" label="Kredit məbləği" value={loan} onChange={setLoan} suffix="₼" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {column("A", a, setA, ca)}
        {column("B", b, setB, cb)}
      </div>
      <p className="mt-5 text-[0.95rem]" aria-live="polite">
        {cheaper
          ? `Müddət üzrə Təklif ${cheaper} ${formatAzn(diff)} daha ucuz başa gəlir. Ümumi xərc = faiz + komissiya + aylıq əlavə xərclər.`
          : "Hər iki təklifin ümumi xərci eynidir."}
      </p>
    </div>
  );
}
