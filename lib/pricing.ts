/** Same rule as backend/config/pricing.js: retail is cost × 1.40, rounded up to the cent. */
export const MARKUP_RATE = 0.4;
export const MARKUP_MULTIPLIER = 1.4;

export function retailFromCost(cost: number) {
  const exact = cost * MARKUP_MULTIPLIER;
  if (!Number.isFinite(exact) || exact <= 0) return 0;
  return Math.ceil(exact * 100 - 1e-6) / 100;
}
