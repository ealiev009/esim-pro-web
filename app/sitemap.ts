import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-04";
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/faq`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/setup`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/refund-policy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
  ];
}
