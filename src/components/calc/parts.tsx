import { useEffect, useRef, useState, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function toText(value: number): string {
  if (!Number.isFinite(value)) return "";
  return String(Math.round(value * 100) / 100).replace(".", ",");
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  suffix,
  hint,
  min,
  max,
  allowNegative = false,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  hint?: string;
  min?: number;
  max?: number;
  allowNegative?: boolean;
}) {
  const [text, setText] = useState(() => toText(value));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) setText(toText(value));
  }, [value]);

  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      <div className="relative mt-1.5">
        <Input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          className={cn("h-11 bg-card text-base tabular-nums", suffix && "pr-12")}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={() => {
            focused.current = false;
            setText(toText(value));
          }}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[^\d.,-]/g, "");
            const raw = allowNegative
              ? cleaned.replace(/(?!^)-/g, "")
              : cleaned.replace(/-/g, "");
            setText(raw);
            const normalized = raw.replace(/\s/g, "").replace(",", ".");
            const parsed = normalized === "" || normalized === "-" ? 0 : Number(normalized);
            const lower = min ?? (allowNegative ? -Number.MAX_SAFE_INTEGER : 0);
            let next = Number.isFinite(parsed) ? Math.max(lower, parsed) : lower;
            if (max !== undefined) next = Math.min(max, next);
            if (Number.isFinite(parsed) && next !== parsed) setText(toText(next));
            onChange(next);
          }}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? <p className="mt-1 text-xs leading-snug text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function CalcShell({
  title,
  intro,
  inputs,
  results,
  footnote,
}: {
  title: string;
  intro: string;
  inputs: ReactNode;
  results: ReactNode;
  footnote: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-soft">
      <div className="border-b border-border px-5 py-5 sm:px-7">
        <span className="kicker inline-block rounded-sm bg-olive-soft px-2 py-1 text-olive">
          Nümunə hesablaması
        </span>
        <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
        <p className="mt-2 max-w-2xl text-[0.95rem] text-muted-foreground">{intro}</p>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="space-y-5 px-5 py-6 sm:px-7">{inputs}</div>
        <div
          className="bg-primary px-5 py-6 text-primary-foreground sm:px-7"
          aria-live="polite"
          data-testid="calc-results"
        >
          {results}
        </div>
      </div>
      <p className="border-t border-border bg-muted px-5 py-3 text-xs leading-relaxed text-muted-foreground sm:px-7">
        {footnote}
      </p>
    </div>
  );
}

export function BigStat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <p className="kicker text-primary-foreground/70">{label}</p>
      <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-olive-bright sm:text-5xl">
        {value}
      </p>
      {sub ? <p className="mt-1 text-sm text-primary-foreground/75">{sub}</p> : null}
    </div>
  );
}

export function StatRow({
  label,
  value,
  strong,
  testId,
}: {
  label: string;
  value: string;
  strong?: boolean;
  testId?: string;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-t border-primary-foreground/15 py-2.5">
      <dt className="min-w-0 text-sm text-primary-foreground/75">{label}</dt>
      <dd
        data-testid={testId}
        className={cn(
          "text-right tabular-nums",
          strong ? "text-lg font-semibold text-primary-foreground" : "text-base",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
