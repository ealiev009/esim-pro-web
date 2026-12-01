import type { Locale } from "@/lib/i18n";

export type PlanTier = {
  dataGb: number;
  days: number;
  priceUsd: number;
};

export type Plan = {
  id: string;
  names: Record<Locale, string>;
  detail?: Record<Locale, string>;
  dataGb: number;
  days: number;
  priceUsd: number;
  tiers: PlanTier[];
};

function plan(id: string, names: Record<Locale, string>, tiers: PlanTier[], detail?: Record<Locale, string>): Plan {
  const from = tiers.reduce((cheapest, tier) => (tier.priceUsd < cheapest.priceUsd ? tier : cheapest), tiers[0]);
  return { id, names, detail, tiers, dataGb: from.dataGb, days: from.days, priceUsd: from.priceUsd };
}

export const plans: Plan[] = [
  plan("ae", { ru: "ОАЭ", en: "UAE", az: "BƏƏ", kz: "БАӘ", uz: "BAA" }, [
    { dataGb: 1, days: 7, priceUsd: 3.5 },
    { dataGb: 3, days: 15, priceUsd: 6.99 },
    { dataGb: 5, days: 30, priceUsd: 10.5 },
  ]),
  plan("tr", { ru: "Турция", en: "Turkey", az: "Türkiyə", kz: "Түркия", uz: "Turkiya" }, [
    { dataGb: 1, days: 7, priceUsd: 1.99 },
    { dataGb: 3, days: 15, priceUsd: 4.5 },
    { dataGb: 5, days: 30, priceUsd: 6.99 },
  ]),
  plan("qa", { ru: "Катар", en: "Qatar", az: "Qətər", kz: "Катар", uz: "Qatar" }, [
    { dataGb: 1, days: 7, priceUsd: 3.99 },
    { dataGb: 3, days: 15, priceUsd: 7.99 },
    { dataGb: 5, days: 30, priceUsd: 11.5 },
  ]),
  plan("az", { ru: "Азербайджан", en: "Azerbaijan", az: "Azərbaycan", kz: "Әзірбайжан", uz: "Ozarbayjon" }, [
    { dataGb: 1, days: 7, priceUsd: 2.5 },
    { dataGb: 3, days: 15, priceUsd: 4.99 },
    { dataGb: 5, days: 30, priceUsd: 7.5 },
  ]),
  plan("vn", { ru: "Вьетнам", en: "Vietnam", az: "Vyetnam", kz: "Вьетнам", uz: "Vyetnam" }, [
    { dataGb: 1, days: 7, priceUsd: 1.99 },
    { dataGb: 3, days: 15, priceUsd: 3.5 },
    { dataGb: 5, days: 30, priceUsd: 5.5 },
  ]),
  plan("th", { ru: "Таиланд", en: "Thailand", az: "Tailand", kz: "Таиланд", uz: "Tailand" }, [
    { dataGb: 1, days: 7, priceUsd: 1.99 },
    { dataGb: 3, days: 15, priceUsd: 3.99 },
    { dataGb: 5, days: 30, priceUsd: 5.99 },
  ]),
];
