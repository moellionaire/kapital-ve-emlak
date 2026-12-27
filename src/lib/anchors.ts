export function mortgageSectionHash(hash?: string): string {
  const requested = (hash ?? "").replace(/^#/, "");
  if (!requested) return "ipoteka-nedir";
  return requested.startsWith("ipoteka-") ? requested : "ipoteka-" + requested;
}
