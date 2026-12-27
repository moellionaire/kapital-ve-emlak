import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { search } from "@/content";
import { useLanguage } from "@/lib/i18n";

const COPY = {
  az: {
    trigger: "Axtarış", title: "Məzmunda axtarış", description: "Dörd bölmənin bütün mövzuları və sualları üzrə axtarın.",
    placeholder: "Məsələn: annuitet, kirayə, IRR…", popular: "Tez-tez axtarılanlar", empty: "üzrə nəticə tapılmadı. Başqa söz yoxlayın.",
    count: "nəticə", suggestions: ["annuitet", "ilkin ödəniş", "net yield", "IRR", "MMC", "lisenziya"],
  },
  en: {
    trigger: "Search", title: "Search the platform", description: "Search topics and questions across all four knowledge areas.",
    placeholder: "For example: annuity, rental yield, IRR…", popular: "Popular searches", empty: "No results found. Try another term.",
    count: "results", suggestions: ["annuity", "down payment", "net yield", "IRR", "company", "license"],
  },
  ru: {
    trigger: "Поиск", title: "Поиск по платформе", description: "Поиск тем и вопросов во всех четырёх разделах.",
    placeholder: "Например: аннуитет, аренда, IRR…", popular: "Популярные запросы", empty: "Ничего не найдено. Попробуйте другой запрос.",
    count: "результатов", suggestions: ["аннуитет", "первоначальный взнос", "доходность аренды", "IRR", "компания", "лицензия"],
  },
} as const;

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { language } = useLanguage();
  const copy = COPY[language];
  const hits = search(query);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-primary-foreground/25 px-3 text-sm text-primary-foreground hover:bg-primary-foreground/10"
        >
          <Search className="size-4" aria-hidden="true" />
          <span>{copy.trigger}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="top-[8%] max-h-[84vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <DialogHeader className="border-b border-border p-4 text-left sm:p-5">
          <DialogTitle className="font-display text-xl">{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
          <Input
            autoFocus
            type="search"
            aria-label={copy.placeholder}
            placeholder={copy.placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-2 h-12 text-base"
          />
        </DialogHeader>
        <div className="max-h-[58vh] overflow-y-auto p-4 sm:p-5">
          {query.trim().length < 2 ? (
            <div>
              <p className="text-sm text-muted-foreground">{copy.popular}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuery(suggestion)}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:border-olive hover:text-olive"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : hits.length === 0 ? (
            <p className="text-muted-foreground">
              {language === "az" ? "“" + query + "” " + copy.empty : copy.empty}
            </p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground" data-testid="search-count">
                {hits.length} {copy.count}
              </p>
              <ul className="mt-3 space-y-2">
                {hits.map((hit) => (
                  <li key={hit.path + "-" + hit.hash + "-" + hit.title}>
                    <Link
                      to={hit.path}
                      hash={hit.hash}
                      onClick={() => setOpen(false)}
                      className="block rounded-md border border-border bg-card p-3.5 hover:border-olive"
                    >
                      <span className="kicker text-olive">{hit.topic} · {hit.kind}</span>
                      <span className="mt-1 block font-display text-lg font-semibold leading-snug">{hit.title}</span>
                      <span className="mt-1 block text-sm leading-snug text-muted-foreground">{hit.snippet}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
