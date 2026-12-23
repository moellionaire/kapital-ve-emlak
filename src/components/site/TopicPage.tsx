import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TOPICS } from "@/content";
import { REVIEWED } from "@/content/site";
import type { Topic } from "@/content/types";
import { BlockView } from "./Blocks";
import { TopicVisual } from "./TopicVisual";

export function TopicPage({ topic }: { topic: Topic }) {
  const toc = [...topic.sections.map((s) => ({ id: s.id, title: s.title })), { id: "faq", title: "Tez-tez verilən suallar" }];
  const others = TOPICS.filter((t) => t.path !== topic.path);

  return (
    <article>
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:py-16">
          <div className="animate-rise">
            <p className="kicker text-olive-bright">Bölmə {topic.number}</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-6xl">{topic.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">{topic.lead}</p>
            <p className="mt-6 text-sm text-primary-foreground/65">Məzmun son dəfə nəzərdən keçirilib: {REVIEWED}</p>
          </div>
          <img
            src={topic.image}
            alt={topic.imageAlt}
            width={1536}
            height={1024}
            fetchPriority="high"
            className="animate-rise aspect-[3/2] w-full rounded-md object-cover"
          />
        </div>
      </header>

      <TopicVisual topic={topic} />

      <nav
        aria-label="Alt mövzular"
        className="sticky top-16 z-20 border-b border-border bg-background/95 backdrop-blur-sm lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          {toc.map((item) => (
            <li key={item.id} className="shrink-0">
              <a href={`#${item.id}`} className="block rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:border-olive hover:text-olive">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-14">
        <aside className="hidden lg:block">
          <nav aria-label="Alt mövzular" className="sticky top-24">
            <p className="kicker text-muted-foreground">Bu bölmədə</p>
            <ol className="mt-4 space-y-1 border-l border-border">
              {toc.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="-ml-px grid grid-cols-[1.75rem_minmax(0,1fr)] border-l-2 border-transparent py-1.5 pl-4 text-[0.92rem] leading-snug text-muted-foreground hover:border-olive hover:text-foreground"
                  >
                    <span className="tabular-nums text-olive">{String(i + 1).padStart(2, "0")}</span>
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">
          {topic.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="reveal-on-scroll scroll-mt-32 lg:scroll-mt-24">
              <p className="kicker text-olive">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-[2.1rem]">{section.title}</h2>
              <div className="mt-6 space-y-6">
                {section.blocks.map((block, j) => (
                  <BlockView key={`${section.id}-${j}`} block={block} id={`${section.id}-${j}`} />
                ))}
              </div>
            </section>
          ))}

          <section id="faq" className="scroll-mt-32 lg:scroll-mt-24">
            <p className="kicker text-olive">FAQ</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-[2.1rem]">Tez-tez verilən suallar</h2>
            <Accordion type="single" collapsible className="mt-6 max-w-[72ch]">
              {topic.faq.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="py-4 text-left font-display text-lg font-semibold">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section className="rounded-md border border-border bg-muted p-5 sm:p-6">
            <p className="kicker text-muted-foreground">Mənbə və tarix qeydi</p>
            <p className="mt-2 max-w-[72ch] text-[0.95rem]">
              Bu səhifədəki bütün rəqəmlər nümunə hesablamasıdır. Faiz, limit, vergi və hüquqi tələblər dəyişə bilər – məzmun {REVIEWED} tarixində nəzərdən keçirilib. Qüvvədə olan şərtləri rəsmi mənbələrdən yoxlayın.
            </p>
            <Link to="/menbeler" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-olive hover:underline">
              Rəsmi mənbələr və hüquqi qeyd <ArrowRight className="size-4" aria-hidden />
            </Link>
          </section>

          <nav aria-label="Digər bölmələr">
            <p className="kicker text-muted-foreground">Digər bölmələr</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {others.map((t) => (
                <li key={t.path}>
                  <Link to={t.path} className="group block h-full rounded-md border border-border bg-card p-4 transition-colors hover:border-olive">
                    <span className="kicker text-olive">{t.number}</span>
                    <span className="mt-1 block font-display text-xl font-semibold group-hover:text-olive">{t.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{t.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </article>
  );
}
