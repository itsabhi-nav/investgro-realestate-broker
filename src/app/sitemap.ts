import type { MetadataRoute } from "next";
import { LISTINGS } from "@/lib/data";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/properties", "/compare", "/about", "/contact", "/privacy", "/terms", "/cookies"].map((p) => ({ url: base + p, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...LISTINGS.map((l) => ({ url: `${base}/properties/${l.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
