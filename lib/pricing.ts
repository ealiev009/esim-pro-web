/** Same rule as backend/config/pricing.js: retail is cost × 1.40, rounded up to the cent. */
export const MARKUP_RATE = 0.4;
export const MARKUP_MULTIPLIER = 1.4;

export function retailFromCost(cost: number) {
  const exact = cost * MARKUP_MULTIPLIER;
  if (!Number.isFinite(exact) || exact <= 0) return 0;
  return Math.ceil(exact * 100 - 1e-6) / 100;
}

/** Fixed storefront rate. Azerbaijani pages show and charge this AZN amount. */
export const USD_TO_AZN = 1.7;

export function aznFromUsd(usd: number) {
  const amount = Number(usd) * USD_TO_AZN;
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return Math.round(amount * 100) / 100;
}
