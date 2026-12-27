// Pure calculation rules for the calculators. All rates are annual percentages.

export function annuityPayment(principal: number, annualRatePct: number, months: number): number {
  if (!(principal > 0) || !(months > 0)) return 0;
  const r = annualRatePct / 100 / 12;
  if (r <= 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export interface MortgageInput {
  price: number;
  downPayment: number;
  annualRatePct: number;
  years: number;
  monthlyExtras: number;
  oneOffCosts: number;
}

export interface MortgageResult {
  loan: number;
  months: number;
  payment: number;
  monthlyTotal: number;
  totalRepayment: number;
  totalInterest: number;
  totalExtras: number;
  upfront: number;
  totalCost: number;
}

export function mortgageSummary(i: MortgageInput): MortgageResult {
  const loan = Math.max(0, i.price - i.downPayment);
  const months = Math.max(0, Math.round(i.years * 12));
  const payment = annuityPayment(loan, i.annualRatePct, months);
  const totalRepayment = payment * months;
  const totalExtras = i.monthlyExtras * months;
  const upfront = i.downPayment + i.oneOffCosts;
  return {
    loan,
    months,
    payment,
    monthlyTotal: payment + i.monthlyExtras,
    totalRepayment,
    totalInterest: Math.max(0, totalRepayment - loan),
    totalExtras,
    upfront,
    totalCost: upfront + totalRepayment + totalExtras,
  };
}

export interface RentalInput {
  price: number;
  equity: number;
  monthlyRent: number;
  vacancyPct: number;
  /** % of collected rent */
  taxPct: number;
  /** % of nominal rent, set aside every month */
  maintenancePct: number;
  /** % of collected rent */
  managementPct: number;
  /** fixed monthly costs such as insurance */
  otherMonthly: number;
  mortgage: { annualRatePct: number; years: number } | null;
}

export interface RentalResult {
  grossYield: number;
  collectedRent: number;
  vacancyLoss: number;
  tax: number;
  maintenance: number;
  management: number;
  totalCosts: number;
  netMonthly: number;
  netAnnual: number;
  netYield: number;
  loan: number;
  mortgagePayment: number;
  /** net rent minus mortgage payment */
  monthlyDifference: number;
  cashOnCash: number;
  /** net rent / mortgage payment; null without a mortgage */
  coverage: number | null;
}

export function rentalSummary(i: RentalInput): RentalResult {
  const vacancyLoss = (i.monthlyRent * i.vacancyPct) / 100;
  const collectedRent = i.monthlyRent - vacancyLoss;
  const tax = (collectedRent * i.taxPct) / 100;
  const maintenance = (i.monthlyRent * i.maintenancePct) / 100;
  const management = (collectedRent * i.managementPct) / 100;
  const totalCosts = tax + maintenance + management + i.otherMonthly;
  const netMonthly = collectedRent - totalCosts;
  const netAnnual = netMonthly * 12;
  const loan = i.mortgage ? Math.max(0, i.price - i.equity) : 0;
  const mortgagePayment = i.mortgage
    ? annuityPayment(loan, i.mortgage.annualRatePct, Math.round(i.mortgage.years * 12))
    : 0;
  const monthlyDifference = netMonthly - mortgagePayment;
  return {
    grossYield: i.price > 0 ? ((i.monthlyRent * 12) / i.price) * 100 : NaN,
    collectedRent,
    vacancyLoss,
    tax,
    maintenance,
    management,
    totalCosts,
    netMonthly,
    netAnnual,
    netYield: i.price > 0 ? (netAnnual / i.price) * 100 : NaN,
    loan,
    mortgagePayment,
    monthlyDifference,
    cashOnCash: i.equity > 0 ? ((monthlyDifference * 12) / i.equity) * 100 : NaN,
    coverage: mortgagePayment > 0 ? netMonthly / mortgagePayment : null,
  };
}

/** flows[0] happens today, flows[t] at the end of year t. */
export function npv(ratePct: number, flows: readonly number[]): number {
  const r = ratePct / 100;
  return flows.reduce((sum, flow, t) => sum + flow / Math.pow(1 + r, t), 0);
}

/** Internal rate of return in %, or null when the flows never change sign. */
export function irr(flows: readonly number[]): number | null {
  let lo = -99;
  let hi = 1000;
  let fLo = npv(lo, flows);
  const fHi = npv(hi, flows);
  if (!Number.isFinite(fLo) || !Number.isFinite(fHi) || fLo * fHi > 0) return null;
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    const fMid = npv(mid, flows);
    if (fLo * fMid <= 0) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }
  return (lo + hi) / 2;
}

export interface ProjectInput {
  initial: number;
  annualCashFlow: number;
  years: number;
  exitValue: number;
  discountPct: number;
}

export interface ProjectResult {
  npv: number;
  irr: number | null;
  roi: number;
  totalIn: number;
}

export function projectSummary(i: ProjectInput): ProjectResult {
  const years = Math.max(1, Math.round(i.years));
  const flows: number[] = [-i.initial];
  for (let y = 1; y <= years; y++) {
    flows.push(i.annualCashFlow + (y === years ? i.exitValue : 0));
  }
  const totalIn = i.annualCashFlow * years + i.exitValue;
  return {
    npv: npv(i.discountPct, flows),
    irr: irr(flows),
    roi: i.initial > 0 ? ((totalIn - i.initial) / i.initial) * 100 : NaN,
    totalIn,
  };
}


/** Year-by-year capital with monthly compounding; contributions are added at month end. */
export function growthSeries(start: number, monthly: number, ratePct: number, years: number) {
  const r = ratePct / 1200;
  let value = start;
  const out = [{ year: 0, value: start, invested: start }];
  for (let m = 1; m <= years * 12; m++) {
    value = value * (1 + r) + monthly;
    if (m % 12 === 0) out.push({ year: m / 12, value, invested: start + monthly * m });
  }
  return out;
}
