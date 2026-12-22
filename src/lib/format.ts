// Deterministic number formatting (no Intl) so server and browser render the same text.
const NBSP = "\u00a0";

export function formatNumber(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return "—";
  const negative = value < 0;
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart = "0", fracPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  const body = fracPart ? `${grouped},${fracPart}` : grouped;
  return negative && Number(fixed) !== 0 ? `−${body}` : body;
}

export function formatAzn(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, decimals)}${NBSP}₼`;
}

export function formatPct(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, decimals)}%`;
}

export function formatRatio(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return `${formatNumber(value, 2)}x`;
}
