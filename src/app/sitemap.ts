import type { MetadataRoute } from "next";
import { LISTINGS } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/properties", "/compare", "/about", "/contact", "/privacy-policy", "/terms", "/cookies"].map((p) => ({ url: siteUrl(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...LISTINGS.map((l) => ({ url: siteUrl(`/properties/${l.slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: siteUrl("/lp/prestige-sector-150"), changeFrequency: "weekly" as const, priority: 0.7 },
  ];
}
