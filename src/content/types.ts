export type WidgetName = "mortgage" | "offers" | "rental" | "project";

export interface Term {
  term: string;
  en?: string;
  def: string;
  formula?: string;
}

export type Block =
  | { t: "p"; text: string }
  | { t: "list"; items: string[] }
  | { t: "note"; kind: "verify" | "warn" | "info"; title: string; text: string }
  | { t: "table"; caption?: string; head: string[]; rows: string[][] }
  | { t: "terms"; items: Term[] }
  | { t: "check"; title: string; items: string[] }
  | { t: "widget"; name: WidgetName };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export type TopicPath = "/ipoteka" | "/dasinmaz-emlak" | "/investisiya" | "/sirket";

export interface Topic {
  path: TopicPath;
  number: string;
  title: string;
  short: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: Section[];
  faq: { q: string; a: string }[];
}
