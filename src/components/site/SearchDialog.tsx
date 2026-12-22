import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { search } from "@/content";

const SUGGESTIONS = ["annuitet", "ilkin ödəniş", "net yield", "IRR", "MMC", "lisenziya"];

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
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
          <Search className="size-4" aria-hidden />
          <span>Axtarış</span>
        </button>
      </DialogTrigger>
      <DialogContent className="top-[8%] max-h-[84vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <DialogHeader className="border-b border-border p-4 text-left sm:p-5">
          <DialogTitle className="font-display text-xl">Məzmunda axtarış</DialogTitle>
          <DialogDescription>Dörd bölmənin bütün mövzuları və suallar üzrə axtarın.</DialogDescription>
          <Input
            autoFocus
            type="search"
            aria-label="Axtarış sözü"
            placeholder="Məsələn: annuitet, kirayə, IRR…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-2 h-12 text-base"
          />
        </DialogHeader>
        <div className="max-h-[58vh] overflow-y-auto p-4 sm:p-5">
          {query.trim().length < 2 ? (
            <div>
              <p className="text-sm text-muted-foreground">Tez-tez axtarılanlar</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:border-olive hover:text-olive"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : hits.length === 0 ? (
            <p className="text-muted-foreground">“{query}” üzrə nəticə tapılmadı. Başqa söz yoxlayın.</p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground" data-testid="search-count">
                {hits.length} nəticə
              </p>
              <ul className="mt-3 space-y-2">
                {hits.map((hit) => (
                  <li key={`${hit.path}-${hit.hash}-${hit.title}`}>
                    <Link
                      to={hit.path}
                      hash={hit.hash}
                      onClick={() => setOpen(false)}
                      className="block rounded-md border border-border bg-card p-3.5 hover:border-olive"
                    >
                      <span className="kicker text-olive">
                        {hit.topic} · {hit.kind}
                      </span>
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
