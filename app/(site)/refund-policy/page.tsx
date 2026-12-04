import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Qaytarılma və Dəyişdirilmə Şərtləri",
  description: "eSIM qaytarılma və dəyişdirilmə şərtləri. Concierge Pro MMC.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <InfoPage kind="refund" />;
}
