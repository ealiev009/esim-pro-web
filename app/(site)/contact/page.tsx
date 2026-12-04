import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Əlaqə",
  description: "Concierge Pro MMC ilə əlaqə: support@esimpro.pro.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <InfoPage kind="contact" />;
}
