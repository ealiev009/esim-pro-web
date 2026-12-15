import type { Metadata } from "next";
import { SetupGuide } from "@/components/setup-guide";

export const metadata: Metadata = {
  title: "Установка eSIM",
  description: "Как поставить ESIM PRO до поездки, включить интернет после прилёта и что делать, если сети нет.",
  alternates: { canonical: "/setup" },
};

export default function Page() {
  return <SetupGuide />;
}
