import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";

export const metadata: Metadata = {
  title: "Политика возврата и отмены",
  description:
    "Возврат средств ESIM PRO за неиспользованный и неактивированный профиль eSIM в течение 14 дней. Travel PRO LLC, Баку.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return <LegalDocument kind="refund" />;
}
