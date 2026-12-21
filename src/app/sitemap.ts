import type { MetadataRoute } from "next";
import { getIndexableLandingSlugs, getListings } from "@/lib/store";
import { siteUrl } from "@/lib/site-url";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [LISTINGS, lpSlugs] = await Promise.all([getListings(), getIndexableLandingSlugs()]);
  return [
    ...["/", "/properties", "/compare", "/about", "/contact", "/privacy-policy", "/terms", "/cookies"].map((p) => ({ url: siteUrl(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...LISTINGS.map((l) => ({ url: siteUrl(`/properties/${l.slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...lpSlugs.map((slug) => ({ url: siteUrl(`/lp/${slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
