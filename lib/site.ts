export const site = {
  name: "ESIM PRO",
  brand: "ESIM PRO",
  domain: "esimpro.pro",
  url: "https://esimpro.pro",
  supportEmail: "support@esimpro.pro",
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || "Concierge Pro MMC",
  companyPlace: "Baku, Azerbaijan",
  companyVoen: process.env.NEXT_PUBLIC_COMPANY_VOEN || "1703105141",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  apkUrl: process.env.NEXT_PUBLIC_APK_URL ?? "",
};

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
