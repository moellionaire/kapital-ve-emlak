import { describe, expect, it } from "vitest";
import { search } from "@/content";

describe("content search", () => {
  it("finds sections without Azerbaijani diacritics", () => {
    const hits = search("annuitet odenis");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0]?.path).toBe("/ipoteka");
  });
  it("supports English and Russian search synonyms", () => {
    for (const query of ["annuity", "down payment", "company", "license", "аннуитет", "первоначальный взнос", "доходность аренды", "компания", "лицензия"]) {
      expect(search(query).length, query).toBeGreaterThan(0);
    }
  });
  it("returns nothing for an empty query", () => {
    expect(search(" ")).toEqual([]);
  });
});

describe("banned content", () => {
  it("has no 36-month plan or roadmap wording", () => {
    expect(search("36 aylıq")).toEqual([]);
    expect(search("yol xəritəsi")).toEqual([]);
  });
});
