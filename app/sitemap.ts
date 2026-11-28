import type { MetadataRoute } from "next";
import { siteUrl, units } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...units.map((unit) => ({
      url: `${siteUrl}${unit.path}`,
      changeFrequency: "monthly" as const,
      priority: unit.lead ? 0.9 : 0.8
    }))
  ];
}
