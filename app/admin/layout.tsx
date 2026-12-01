import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Панель",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-full flex-1 bg-[#0F141A]">{children}</main>;
}
