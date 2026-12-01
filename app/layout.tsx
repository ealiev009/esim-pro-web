import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { LanguageProvider } from "@/components/language";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const description =
  "ESIM PRO — цифровая SIM для поездок: интернет в 200+ странах без роуминга, установка примерно за минуту, оплата картой или ваучером турагентства.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ESIM PRO — интернет в 200+ странах без роуминга",
    template: "%s · ESIM PRO",
  },
  description,
  applicationName: "ESIM PRO",
  keywords: ["eSIM", "ESIM PRO", "esimpro", "travel esim", "роуминг", "ваучер"],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: site.url,
    siteName: site.brand,
    title: "ESIM PRO",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "ESIM PRO",
    description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.brand,
    url: site.url,
    email: site.supportEmail,
  };

  return (
    <html lang="ru" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#0F141A] text-[#F8FAFC]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
