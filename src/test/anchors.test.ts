import { describe, expect, it } from "vitest";
import { mortgageSectionHash } from "@/lib/anchors";

describe("mortgage section redirects", () => {
  it("defaults to the mortgage overview", () => {
    expect(mortgageSectionHash()).toBe("ipoteka-nedir");
  });

  it("prefixes mortgage section anchors when redirecting to the property page", () => {
    expect(mortgageSectionHash("faq")).toBe("faq");
    expect(mortgageSectionHash("kalkulyator")).toBe("ipoteka-kalkulyator");
    expect(mortgageSectionHash("#riskler")).toBe("ipoteka-riskler");
  });

  it("does not double-prefix an already qualified anchor", () => {
    expect(mortgageSectionHash("ipoteka-nedir")).toBe("ipoteka-nedir");
  });
});
