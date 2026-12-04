import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "İstifadəçi Şərtləri və Çatdırılma Qaydaları",
  description: "esimpro.pro istifadə və rəqəmsal çatdırılma şərtləri. Concierge Pro MMC, VÖEN 1703105141.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <InfoPage kind="terms" />;
}
