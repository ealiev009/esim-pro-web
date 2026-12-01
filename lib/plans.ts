import type { Locale } from "@/lib/i18n";

export type Plan = {
  id: string;
  names: Record<Locale, string>;
  detail?: Record<Locale, string>;
  dataGb: number;
  days: number;
  priceUsd: number;
};

export const plans: Plan[] = [
  { id: "ae", dataGb: 5, days: 15, priceUsd: 12.9, names: { ru: "ОАЭ", en: "UAE", az: "BƏƏ" } },
  { id: "tr", dataGb: 5, days: 15, priceUsd: 8.9, names: { ru: "Турция", en: "Turkey", az: "Türkiyə" } },
  { id: "qa", dataGb: 3, days: 15, priceUsd: 11.9, names: { ru: "Катар", en: "Qatar", az: "Qətər" } },
  { id: "ge", dataGb: 5, days: 15, priceUsd: 7.9, names: { ru: "Грузия", en: "Georgia", az: "Gürcüstan" } },
  { id: "kz", dataGb: 5, days: 15, priceUsd: 9.9, names: { ru: "Казахстан", en: "Kazakhstan", az: "Qazaxıstan" } },
  { id: "sa", dataGb: 5, days: 15, priceUsd: 12.5, names: { ru: "Саудовская Аравия", en: "Saudi Arabia", az: "Səudiyyə Ərəbistanı" } },
  { id: "vn", dataGb: 8, days: 15, priceUsd: 9.5, names: { ru: "Вьетнам", en: "Vietnam", az: "Vyetnam" } },
  { id: "th", dataGb: 8, days: 15, priceUsd: 9.9, names: { ru: "Таиланд", en: "Thailand", az: "Tailand" } },
  {
    id: "eu",
    dataGb: 10,
    days: 30,
    priceUsd: 18.9,
    names: { ru: "Европа", en: "Europe", az: "Avropa" },
    detail: {
      ru: "30+ стран одним пакетом",
      en: "30+ countries in one plan",
      az: "Bir paketdə 30+ ölkə",
    },
  },
];
