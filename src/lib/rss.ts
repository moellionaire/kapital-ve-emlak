export function safeCodePoint(value: number): string {
  return Number.isInteger(value) && value >= 0 && value <= 0x10ffff && !(value >= 0xd800 && value <= 0xdfff)
    ? String.fromCodePoint(value)
    : "�";
}

/** Extract RSS 2.0 items and Atom entries without relying on fragile backreference parsing. */
export function extractRssItems(xml: string): string[] {
  return xml.match(/<(?:item|entry)(?:\s[^>]*)?>[\s\S]*?<\/(?:item|entry)>/gi) ?? [];
}
