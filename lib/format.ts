import type { Locale } from "@/lib/i18n";

export function formatPrice(value: number, locale: Locale) {
  const tag = locale === "ru" ? "ru-RU" : locale === "az" ? "az-AZ" : "en-US";
  return new Intl.NumberFormat(tag, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatDays(days: number, locale: Locale) {
  if (locale === "en") return `${days} days`;
  if (locale === "az") return `${days} gün`;

  const mod10 = days % 10;
  const mod100 = days % 100;
  if (mod100 >= 11 && mod100 <= 14) return `${days} дней`;
  if (mod10 === 1) return `${days} день`;
  if (mod10 >= 2 && mod10 <= 4) return `${days} дня`;
  return `${days} дней`;
}

export function formatData(gigabytes: number, locale: Locale) {
  if (locale === "ru") return `${gigabytes} ГБ`;
  return `${gigabytes} GB`;
}
