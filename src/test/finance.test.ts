import { describe, expect, it } from "vitest";
import { annuityPayment, irr, mortgageSummary, npv, rentalSummary } from "@/lib/finance";

describe("annuity payment", () => {
  it("matches the standard annuity formula", () => {
    expect(annuityPayment(100000, 12, 12)).toBeCloseTo(8884.88, 2);
  });
  it("splits the loan evenly at 0% interest", () => {
    expect(annuityPayment(120000, 0, 120)).toBe(1000);
  });
});

describe("mortgage summary", () => {
  it("computes loan, total interest, repayment and upfront costs", () => {
    const r = mortgageSummary({
      price: 130000,
      downPayment: 30000,
      annualRatePct: 12,
      years: 1,
      monthlyExtras: 50,
      oneOffCosts: 2000,
    });
    expect(r.loan).toBe(100000);
    expect(r.totalRepayment).toBeCloseTo(106618.55, 1);
    expect(r.totalInterest).toBeCloseTo(6618.55, 1);
    expect(r.monthlyTotal).toBeCloseTo(8934.88, 2);
    expect(r.upfront).toBe(32000);
  });
});

describe("rental summary", () => {
  const base = {
    price: 120000,
    equity: 120000,
    monthlyRent: 1000,
    vacancyPct: 10,
    taxPct: 10,
    maintenancePct: 5,
    managementPct: 10,
    otherMonthly: 20,
  };
  it("uses net rent after all costs, not gross rent", () => {
    const r = rentalSummary({ ...base, mortgage: null });
    expect(r.netMonthly).toBeCloseTo(650, 6);
    expect(r.netYield).toBeCloseTo(6.5, 6);
    expect(r.grossYield).toBeCloseTo(10, 6);
    expect(r.coverage).toBeNull();
  });
  it("shows net rent / mortgage payment and the monthly difference", () => {
    const r = rentalSummary({ ...base, equity: 60000, mortgage: { annualRatePct: 0, years: 10 } });
    expect(r.mortgagePayment).toBe(500);
    expect(r.coverage).toBeCloseTo(1.3, 6);
    expect(r.monthlyDifference).toBeCloseTo(150, 6);
    expect(r.cashOnCash).toBeCloseTo(3, 6);
  });
});

describe("npv and irr", () => {
  it("discounts future flows", () => {
    expect(npv(10, [-1000, 1100])).toBeCloseTo(0, 6);
  });
  it("finds the rate where npv is zero", () => {
    expect(irr([-1000, 1100])).toBeCloseTo(10, 4);
    expect(irr([100, 100])).toBeNull();
  });
});

describe("coverage verdict (1.2x cautious benchmark)", () => {
  it("flags below 1.0x, between, and at or above 1.2x", async () => {
    const { coverageVerdict } = await import("@/components/calc/RentalCalculator");
    expect(coverageVerdict(0.9).tone).toBe("bad");
    expect(coverageVerdict(1.1).tone).toBe("mid");
    expect(coverageVerdict(1.2).tone).toBe("good");
    expect(coverageVerdict(1.5).text).toContain("zəmanət deyil");
  });
});


import { growthSeries } from "@/lib/finance";
describe("growthSeries", () => {
  it("compounds monthly with end-of-month contributions", () => {
    const last = growthSeries(5000, 200, 8, 10).at(-1)!;
    expect(Math.round(last.value)).toBe(47687);
    expect(last.invested).toBe(29000);
  });
  it("adds no gain at a zero rate", () => {
    expect(growthSeries(1000, 100, 0, 2).at(-1)!.value).toBe(3400);
  });
});
