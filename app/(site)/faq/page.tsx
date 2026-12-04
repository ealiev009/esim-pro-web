import type { Metadata } from "next";
import { Faq } from "@/components/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Заказ eSIM без регистрации, срок пакета, проверка EID и установка.",
  alternates: { canonical: "/faq" },
};

export default function Page() {
  return <Faq />;
}
