"use client";
import { useEffect, useState } from "react";
import { PropertyCard } from "@/components/property/property-card";
import { useSiteData } from "./site-data";

const KEY = "investgro:recent";
const read = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };

export function TrackView({ slug }: { slug: string }) {
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify([slug, ...read().filter((s) => s !== slug)].slice(0, 8))); } catch {} }, [slug]);
  return null;
}

export function RecentlyViewed({ exclude, title = "Recently viewed" }: { exclude?: string; title?: string }) {
  const { listings: LISTINGS } = useSiteData();
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => setSlugs(read().filter((s) => s !== exclude).slice(0, 3)), [exclude]);
  const items = slugs.map((s) => LISTINGS.find((l) => l.slug === s)).filter(Boolean) as typeof LISTINGS;
  if (!items.length) return null;
  return (
    <section className="border-t border-line bg-ivory py-16 md:py-20"><div className="mx-auto max-w-[1440px] px-6 lg:px-12">
      <h2 className="mb-10 text-[clamp(1.3rem,1.9vw,1.75rem)] leading-none">{title}</h2>
      <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{items.map((l) => <PropertyCard key={l.slug} l={l} />)}</div>
    </div></section>
  );
}
