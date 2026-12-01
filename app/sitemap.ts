import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-01";
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/refund`, lastModified, changeFrequency: "yearly", priority: 0.4 },
  ];
}
