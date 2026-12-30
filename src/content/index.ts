import { emlak } from "./emlak";
import { investisiya } from "./investisiya";
import { ipoteka } from "./ipoteka";
import { sirket } from "./sirket";
import type { Block, Topic, TopicPath } from "./types";

export const TOPICS: readonly Topic[] = [ipoteka, emlak, investisiya, sirket];

const WIDGET_TEXT: Record<string, string> = {
  mortgage: "İpoteka kalkulyatoru: əmlak qiyməti, ilkin ödəniş, illik faiz, müddət, aylıq ödəniş, ümumi faiz, ümumi geri ödəniş, ilkin xərclər.",
  offers: "Bank təkliflərinin müqayisəsi kalkulyatoru: iki təklif, faiz, komissiya, sığorta, ümumi xərc.",
  rental: "Kirayə gəlirliliyi kalkulyatoru: xalis aylıq gəlir, net yield, cash-on-cash return, net rent / mortgage payment, 1.2x.",
  project: "Layihə kalkulyatoru: NPV, IRR, ROI, ssenari analizi, pessimist, baza, optimist.",
};

function blockText(b: Block): string {
  switch (b.t) {
    case "p":
      return b.text;
    case "list":
      return b.items.join(" ");
    case "note":
      return `${b.title}. ${b.text}`;
    case "table":
      return [b.caption ?? "", b.head.join(" "), ...b.rows.map((r) => r.join(" "))].join(" ");
    case "terms":
      return b.items.map((i) => `${i.term} ${i.en ?? ""}. ${i.def} ${i.formula ?? ""}`).join(" ");
    case "check":
      return `${b.title}. ${b.items.join(" ")}`;
    case "widget":
      return WIDGET_TEXT[b.name] ?? "";
  }
}

export interface SearchEntry {
  path: TopicPath;
  hash: string;
  topic: string;
  title: string;
  text: string;
  kind: "Bölmə" | "Sual";
}

export const SEARCH_INDEX: readonly SearchEntry[] = TOPICS.flatMap((topic) => [
  ...topic.sections.map(
    (s): SearchEntry => ({
      path: topic.path,
      hash: s.id,
      topic: topic.title,
      title: s.title,
      text: s.blocks.map(blockText).join(" "),
      kind: "Bölmə",
    }),
  ),
  ...topic.faq.map(
    (f): SearchEntry => ({
      path: topic.path,
      hash: "faq",
      topic: topic.title,
      title: f.q,
      text: f.a,
      kind: "Sual",
    }),
  ),
]);

const FOLD: Record<string, string> = { ə: "e", ı: "i", ö: "o", ü: "u", ş: "s", ç: "c", ğ: "g" };

/** Lowercases and removes Azerbaijani diacritics, so "ipoteka odenis" finds "İpoteka ödəniş". */
export function fold(text: string): string {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "ı")
    .toLowerCase()
    .replace(/[əıöüşçğ]/g, (c) => FOLD[c] ?? c);
}

const FOLDED = SEARCH_INDEX.map((e) => ({ title: fold(e.title), text: fold(e.text) }));

const SEARCH_SYNONYMS: Record<string, string[]> = {
  annuity: ["annuitet", "annuitetni"],
  down: ["ilkin"],
  payment: ["odenis"],
  rental: ["kiraye"],
  yield: ["gelirlilik", "gelirlili"],
  company: ["sirket", "mmc"],
  license: ["lisenziya", "icaze"],
  "аннуитет": ["annuity", "annuitet"],
  "первоначальный": ["ilkin", "down"],
  "взнос": ["odenis", "payment"],
  "доходность": ["yield", "gelirlilik", "gelirlili"],
  "аренды": ["rental", "kiraye"],
  "ипотека": ["mortgage", "ipoteka"],
  "недвижимость": ["property", "emlak"],
  "компания": ["company", "sirket", "mmc"],
  "лицензия": ["license", "icaze"],
  "инвестиции": ["investing", "investisiya"],
  "налог": ["tax", "vergi"],
  "облигации": ["bonds", "bond", "istiqraz"],
  "акции": ["stocks", "shares", "sehmler"],
  "прибыль": ["profit", "menfeet"],
};

export interface SearchHit extends SearchEntry {
  snippet: string;
}

export function search(query: string): SearchHit[] {
  const words = fold(query)
    .split(/\s+/)
    .filter((word) => word.length >= 2)
    .map((word) => [word, ...(SEARCH_SYNONYMS[word] ?? []).map(fold)]);
  if (words.length === 0) return [];
  const scored: { hit: SearchHit; score: number }[] = [];
  SEARCH_INDEX.forEach((entry, i) => {
    const f = FOLDED[i];
    if (!f) return;
    let score = 0;
    const matchedWords: string[] = [];
    for (const alternatives of words) {
      let bestScore = 0;
      let bestWord = alternatives[0] ?? "";
      for (const word of alternatives) {
        const inTitle = f.title.includes(word);
        const inText = f.text.includes(word);
        const wordScore = (inTitle ? 5 : 0) + (inText ? 1 : 0);
        if (wordScore > bestScore) {
          bestScore = wordScore;
          bestWord = word;
        }
      }
      if (bestScore === 0) return;
      score += bestScore;
      matchedWords.push(bestWord);
    }
    const first = matchedWords[0] ?? "";
    const pos = f.text.indexOf(first);
    const start = pos < 0 ? 0 : Math.max(0, pos - 70);
    const raw = entry.text.slice(start, start + 220).trim();
    const snippet = `${start > 0 ? "… " : ""}${raw}${start + 220 < entry.text.length ? " …" : ""}`;
    scored.push({ hit: { ...entry, snippet }, score });
  });
  return scored.sort((a, b) => b.score - a.score).map((s) => s.hit);
}
