import type { Locale } from "@/lib/i18n";

export const supportPhoneDisplay = "+994 55 255 90 00";
export const supportPhoneHref = "tel:+994552559000";
export const whatsappUrl = "https://wa.me/994552559000";

export const officeAddresses: Record<Locale, string> = {
  az: "Bakı şəhəri, Vaqif prospekti 5",
  ru: "г. Баку, проспект Вагифа, 5",
  en: "5 Vagif Avenue, Baku, Azerbaijan",
  uz: "Boku shahri, Voqif shoh ko'chasi 5",
  kz: "Баку қаласы, Вагиф даңғылы 5",
};

export const site = {
  name: "ESIM PRO",
  brand: "ESIM PRO",
  domain: "esimpro.pro",
  url: "https://esimpro.pro",
  supportEmail: "support@esimpro.pro",
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || "Concierge Pro MMC",
  companyVoen: process.env.NEXT_PUBLIC_COMPANY_VOEN || "1703105141",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || supportPhoneDisplay,
  supportPhoneHref,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "994552559000",
  whatsappUrl,
  apkUrl: process.env.NEXT_PUBLIC_APK_URL ?? "",
};

export function officeAddress(locale: Locale) {
  return officeAddresses[locale];
}

export function whatsappHref(message: string) {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return `mailto:${site.supportEmail}?subject=${encodeURIComponent("ESIM PRO")}&body=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function hasWhatsappNumber() {
  return site.whatsappNumber.replace(/\D/g, "").length > 0;
}

export function supportTelHref() {
  const digits = site.supportPhone.replace(/\D/g, "");
  return digits ? `tel:+${digits}` : supportPhoneHref;
}
