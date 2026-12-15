import type { Locale } from "@/lib/i18n";
import { aznFromUsd } from "@/lib/pricing";

const priceTag: Record<Locale, string> = {
  ru: "ru-RU",
  en: "en-US",
  az: "az-AZ",
  kz: "kk-KZ",
  uz: "uz-UZ",
};

export function formatAzn(usd: number) {
  return new Intl.NumberFormat("az-AZ", {
    style: "currency",
    currency: "AZN",
    minimumFractionDigits: 2,
  }).format(aznFromUsd(usd));
}

export function formatPrice(value: number, locale: Locale) {
  const azn = locale === "az";
  return new Intl.NumberFormat(priceTag[locale], {
    style: "currency",
    currency: azn ? "AZN" : "USD",
    minimumFractionDigits: 2,
  }).format(azn ? aznFromUsd(value) : value);
}

export function formatDays(days: number, locale: Locale) {
  if (locale === "en") return `${days} days`;
  if (locale === "az") return `${days} gün`;
  if (locale === "kz") return `${days} күн`;
  if (locale === "uz") return `${days} kun`;

  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod100 >= 11 && mod100 <= 14) return `${days} дней`;
  if (mod10 === 1) return `${days} день`;
  if (mod10 >= 2 && mod10 <= 4) return `${days} дня`;
  return `${days} дней`;
}

export function formatData(gigabytes: number, locale: Locale) {
  if (locale === "ru" || locale === "kz") return `${gigabytes} ГБ`;
  return `${gigabytes} GB`;
}
