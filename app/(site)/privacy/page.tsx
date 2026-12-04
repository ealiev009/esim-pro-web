import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Məxfilik Siyasəti",
  description: "Concierge Pro MMC məxfilik siyasəti və OderoPay ödəniş təhlükəsizliyi.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <InfoPage kind="privacy" />;
}
