import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = {
  title: "Условия использования",
  description:
    "Условия использования ESIM PRO: пакеты мобильного интернета, ваучеры турагентств, установка eSIM и возвраты.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDocument kind="terms" />;
}
