import { useState } from "react";
import { AlertTriangle, CalendarCheck, Info } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { MortgageCalculator } from "@/components/calc/MortgageCalculator";
import { OfferCompare } from "@/components/calc/OfferCompare";
import { ProjectCalculator } from "@/components/calc/ProjectCalculator";
import { RentalCalculator } from "@/components/calc/RentalCalculator";
import type { Block, WidgetName } from "@/content/types";
import { cn } from "@/lib/utils";

function Widget({ name }: { name: WidgetName }) {
  switch (name) {
    case "mortgage":
      return <MortgageCalculator />;
    case "offers":
      return <OfferCompare />;
    case "rental":
      return <RentalCalculator />;
    case "project":
      return <ProjectCalculator />;
  }
}

function Checklist({ id, title, items }: { id: string; title: string; items: string[] }) {
  const [done, setDone] = useState<readonly boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;
  return (
    <div className="rounded-lg border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        <span className="text-sm tabular-nums text-muted-foreground">
          {count} / {items.length} yoxlanıb
        </span>
      </div>
      <div className="mt-3 h-1 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-olive transition-[width] duration-300"
          style={{ width: `${(count / items.length) * 100}%` }}
        />
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item, i) => {
          const cid = `${id}-${i}`;
          return (
            <li key={cid} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Checkbox
                id={cid}
                className="mt-1 size-5"
                checked={done[i] ?? false}
                onCheckedChange={(v) => setDone((prev) => prev.map((d, j) => (j === i ? v === true : d)))}
              />
              <label htmlFor={cid} className={cn("cursor-pointer text-[0.98rem]", done[i] && "text-muted-foreground line-through")}>
                {item}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const NOTE = {
  verify: { Icon: CalendarCheck, box: "border-olive bg-olive-soft", icon: "text-olive", tag: "Tarixlə yoxlayın" },
  warn: { Icon: AlertTriangle, box: "border-warn bg-warn-soft", icon: "text-warn", tag: "Diqqət" },
  info: { Icon: Info, box: "border-border bg-muted", icon: "text-primary", tag: "Qeyd" },
} as const;

export function BlockView({ block, id }: { block: Block; id: string }) {
  switch (block.t) {
    case "p":
      return <p className="max-w-[68ch]">{block.text}</p>;
    case "list":
      return (
        <ul className="max-w-[68ch] space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span className="mt-[0.7em] size-1.5 rounded-full bg-olive" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "note": {
      const n = NOTE[block.kind];
      return (
        <aside className={cn("grid max-w-[72ch] grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded-md border-l-4 p-4 sm:p-5", n.box)}>
          <n.Icon className={cn("mt-0.5 size-5 shrink-0", n.icon)} aria-hidden />
          <div>
            <p className={cn("kicker", n.icon)}>{n.tag}</p>
            <p className="mt-1 font-display text-lg font-semibold leading-snug">{block.title}</p>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed">{block.text}</p>
          </div>
        </aside>
      );
    }
    case "table":
      return (
        <figure className="min-w-0 max-w-full">
          <div className="w-full min-w-0 max-w-full overflow-x-auto rounded-md border border-border bg-card [overscroll-behavior-x:contain] [-webkit-overflow-scrolling:touch]">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[0.93rem]">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  {block.head.map((h, i) => (
                    <th key={`${h}-${i}`} scope="col" className="px-4 py-3 text-sm font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top even:bg-muted/60">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-semibold">
                          {cell}
                        </th>
                      ) : (
                        <td key={i} className="px-4 py-3 leading-snug">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? <figcaption className="mt-2 text-sm text-muted-foreground">{block.caption}</figcaption> : null}
        </figure>
      );
    case "terms":
      return (
        <dl className="grid gap-4 md:grid-cols-2">
          {block.items.map((item) => (
            <div key={item.term} className="rounded-md border border-border bg-card p-4 sm:p-5">
              <dt className="font-display text-lg font-semibold leading-snug">
                {item.term}
                {item.en ? <span className="ml-2 font-sans text-sm font-normal text-muted-foreground">({item.en})</span> : null}
              </dt>
              <dd className="mt-2 text-[0.95rem] leading-relaxed">
                {item.def}
                {item.formula ? (
                  <span className="mt-3 block rounded-sm bg-olive-soft px-3 py-2 text-sm font-medium text-foreground">
                    {item.formula}
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "check":
      return <Checklist id={id} title={block.title} items={block.items} />;
    case "widget":
      return <Widget name={block.name} />;
  }
}
