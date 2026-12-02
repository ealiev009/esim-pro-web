/** Same rule as backend/config/pricing.js: retail is cost × 1.40, never rounded down. */
export const MARKUP_RATE = 0.4;
export const MARKUP_MULTIPLIER = 1.4;

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

function ceilMoney(value: number) {
  return Math.ceil(value * 100 - 1e-6) / 100;
}

function charmPrice(value: number) {
  if (!Number.isFinite(value) || value <= 0) return 0;
  const whole = Math.floor(value + 1e-9);
  for (let step = 0; step < 12; step += 1) {
    for (const ending of [0.5, 0.99]) {
      const candidate = roundMoney(whole + step + ending);
      if (candidate + 1e-9 >= value) return candidate;
    }
  }
  return ceilMoney(value);
}

export function retailFromCost(cost: number) {
  const exact = cost * MARKUP_MULTIPLIER;
  const priced = charmPrice(exact);
  return priced + 1e-9 < exact ? ceilMoney(exact) : priced;
}
