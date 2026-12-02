import type { Locale } from "@/lib/i18n";
import { retailFromCost } from "@/lib/pricing";

export type PlanTier = {
  dataGb: number;
  days: number;
  costUsd: number;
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

function tier(dataGb: number, days: number, costUsd: number): PlanTier {
  return { dataGb, days, costUsd, priceUsd: retailFromCost(costUsd) };
}

function plan(id: string, names: Record<Locale, string>, tiers: PlanTier[], detail?: Record<Locale, string>): Plan {
  const from = tiers.reduce((cheapest, item) => (item.priceUsd < cheapest.priceUsd ? item : cheapest), tiers[0]);
  return { id, names, detail, tiers, dataGb: from.dataGb, days: from.days, priceUsd: from.priceUsd };
}

export const plans: Plan[] = [
  plan("ae", { ru: "ОАЭ", en: "UAE", az: "BƏƏ", kz: "БАӘ", uz: "BAA" }, [
    tier(1, 7, 2.2),
    tier(3, 15, 4.8),
    tier(5, 30, 7.4),
  ]),
  plan("tr", { ru: "Турция", en: "Turkey", az: "Türkiyə", kz: "Түркия", uz: "Turkiya" }, [
    tier(1, 7, 1.4),
    tier(3, 15, 3.1),
    tier(5, 30, 4.9),
  ]),
  plan("qa", { ru: "Катар", en: "Qatar", az: "Qətər", kz: "Катар", uz: "Qatar" }, [
    tier(1, 7, 2.6),
    tier(3, 15, 5.4),
    tier(5, 30, 8.2),
  ]),
  plan("az", { ru: "Азербайджан", en: "Azerbaijan", az: "Azərbaycan", kz: "Әзірбайжан", uz: "Ozarbayjon" }, [
    tier(1, 7, 1.6),
    tier(3, 15, 3.4),
    tier(5, 30, 5.2),
  ]),
  plan("vn", { ru: "Вьетнам", en: "Vietnam", az: "Vyetnam", kz: "Вьетнам", uz: "Vyetnam" }, [
    tier(1, 7, 1.1),
    tier(3, 15, 2.4),
    tier(5, 30, 3.8),
  ]),
  plan("th", { ru: "Таиланд", en: "Thailand", az: "Tailand", kz: "Таиланд", uz: "Tailand" }, [
    tier(1, 7, 1.2),
    tier(3, 15, 2.6),
    tier(5, 30, 4),
  ]),
];
