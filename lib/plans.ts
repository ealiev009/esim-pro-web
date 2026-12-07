import type { Locale } from "@/lib/i18n";
import { retailFromCost } from "@/lib/pricing";

export type PlanTier = {
  dataGb: number;
  days: number;
  costUsd: number;
  priceUsd: number;
};

export type PlanPhoto = {
  src: string;
  width: number;
  height: number;
  city: Record<Locale, string>;
};

export type Plan = {
  id: string;
  names: Record<Locale, string>;
  detail?: Record<Locale, string>;
  photo: PlanPhoto;
  dataGb: number;
  days: number;
  priceUsd: number;
  tiers: PlanTier[];
};

function tier(dataGb: number, days: number, costUsd: number): PlanTier {
  return { dataGb, days, costUsd, priceUsd: retailFromCost(costUsd) };
}

function plan(id: string, names: Record<Locale, string>, tiers: PlanTier[], photo: PlanPhoto, detail?: Record<Locale, string>): Plan {
  const from = tiers.reduce((cheapest, item) => (item.priceUsd < cheapest.priceUsd ? item : cheapest), tiers[0]);
  return { id, names, detail, photo, tiers, dataGb: from.dataGb, days: from.days, priceUsd: from.priceUsd };
}

export const plans: Plan[] = [
  plan("ae", { ru: "ОАЭ", en: "UAE", az: "BƏƏ", kz: "БАӘ", uz: "BAA" }, [
    tier(1, 7, 2.2),
    tier(3, 15, 4.8),
    tier(5, 30, 7.4),
  ], {
    src: "/destinations/ae.webp",
    width: 840,
    height: 520,
    city: { ru: "Дубай", en: "Dubai", az: "Dubay", kz: "Дубай", uz: "Dubay" },
  }),
  plan("tr", { ru: "Турция", en: "Turkey", az: "Türkiyə", kz: "Түркия", uz: "Turkiya" }, [
    tier(1, 7, 1.4),
    tier(3, 15, 3.1),
    tier(5, 30, 4.9),
  ], {
    src: "/destinations/tr.webp",
    width: 840,
    height: 520,
    city: { ru: "Стамбул", en: "Istanbul", az: "İstanbul", kz: "Стамбұл", uz: "Istanbul" },
  }),
  plan("qa", { ru: "Катар", en: "Qatar", az: "Qətər", kz: "Катар", uz: "Qatar" }, [
    tier(1, 7, 2.6),
    tier(3, 15, 5.4),
    tier(5, 30, 8.2),
  ], {
    src: "/destinations/qa.webp",
    width: 840,
    height: 520,
    city: { ru: "Доха", en: "Doha", az: "Doha", kz: "Доха", uz: "Doha" },
  }),
  plan("az", { ru: "Азербайджан", en: "Azerbaijan", az: "Azərbaycan", kz: "Әзірбайжан", uz: "Ozarbayjon" }, [
    tier(1, 7, 1.6),
    tier(3, 15, 3.4),
    tier(5, 30, 5.2),
  ], {
    src: "/destinations/az.webp",
    width: 840,
    height: 520,
    city: { ru: "Баку", en: "Baku", az: "Bakı", kz: "Баку", uz: "Boku" },
  }),
  plan("vn", { ru: "Вьетнам", en: "Vietnam", az: "Vyetnam", kz: "Вьетнам", uz: "Vyetnam" }, [
    tier(1, 7, 1.1),
    tier(3, 15, 2.4),
    tier(5, 30, 3.8),
  ], {
    src: "/destinations/vn.webp",
    width: 840,
    height: 520,
    city: { ru: "Ханой", en: "Hanoi", az: "Hanoy", kz: "Ханой", uz: "Xanoy" },
  }),
  plan("th", { ru: "Таиланд", en: "Thailand", az: "Tailand", kz: "Таиланд", uz: "Tailand" }, [
    tier(1, 7, 1.2),
    tier(3, 15, 2.6),
    tier(5, 30, 4),
  ], {
    src: "/destinations/th.webp",
    width: 840,
    height: 520,
    city: { ru: "Бангкок", en: "Bangkok", az: "Banqkok", kz: "Бангкок", uz: "Bangkok" },
  }),
];
