import { describe, expect, it } from "vitest";
import { TOPICS, SEARCH_INDEX } from "@/content";
import { mortgageSectionHash } from "@/lib/anchors";

describe("content structure", () => {
  it("keeps section anchors unique within every topic", () => {
    for (const topic of TOPICS) {
      const ids = topic.sections.map((section) => section.id);
      expect(new Set(ids).size, topic.path).toBe(ids.length);
    }
  });

  it("keeps every search result attached to a known topic", () => {
    const paths = new Set(TOPICS.map((topic) => topic.path));
    expect(SEARCH_INDEX.length).toBeGreaterThan(0);
    for (const entry of SEARCH_INDEX) {
      expect(paths.has(entry.path)).toBe(true);
      const targetPath = entry.path === "/ipoteka" ? "/dasinmaz-emlak" : entry.path;
      const target = TOPICS.find((topic) => topic.path === targetPath);
      if (entry.kind === "Sual") {
        expect(target?.faq.some((faq) => faq.q === entry.title), entry.title).toBe(true);
      } else {
        const hash = entry.path === "/ipoteka" ? mortgageSectionHash(entry.hash) : entry.hash;
        expect(target?.sections.some((section) => section.id === hash), entry.title).toBe(true);
      }
    }
  });
});
