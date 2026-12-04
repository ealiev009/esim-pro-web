import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Haqqımızda",
  description: "Concierge Pro MMC, VÖEN 1703105141. eSIM Pro haqqında.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <InfoPage kind="about" />;
}
