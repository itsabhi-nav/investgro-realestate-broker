"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { Compare as CompareIcon, X } from "@/components/ui/icons";
import { pic, type Listing } from "@/lib/data";
import { useSiteData } from "./site-data";
import { cn } from "@/lib/utils";

const KEY = "investgro:compare";
export const MAX_COMPARE = 2;
type Ctx = { slugs: string[]; has: (s: string) => boolean; toggle: (s: string) => void; set: (s: string[]) => void; remove: (s: string) => void; clear: () => void };
const C = createContext<Ctx | null>(null);
export const useCompare = () => { const c = useContext(C); if (!c) throw new Error("CompareProvider missing"); return c; };

export function CompareProvider({ children, catalog = [] }: { children: React.ReactNode; catalog?: Listing[] }) {
  const known = useCallback((s: string) => catalog.some((l) => l.slug === s), [catalog]);
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => { try { setSlugs((JSON.parse(localStorage.getItem(KEY) || "[]") as string[]).filter((s) => known(s)).slice(0, MAX_COMPARE)); } catch {} }, [known]);
  const commit = useCallback((next: string[]) => { setSlugs(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} }, []);
  const toggle = useCallback((s: string) => {
    setSlugs((cur) => {
      let next: string[];
      if (cur.includes(s)) next = cur.filter((x) => x !== s);
      else if (cur.length >= MAX_COMPARE) { next = [...cur.slice(1), s]; queueMicrotask(() => toast(`Compare holds ${MAX_COMPARE} properties. Replaced the first one.`)); }
      else { next = [...cur, s]; queueMicrotask(() => toast(`${catalog.find((x) => x.slug === s)?.name ?? "Property"} added to compare`)); }
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [catalog]);
  const v = useMemo<Ctx>(() => ({ slugs, has: (s) => slugs.includes(s), toggle, set: (s) => commit(s.filter((x) => known(x)).slice(0, MAX_COMPARE)), remove: (s) => commit(slugs.filter((x) => x !== s)), clear: () => commit([]) }), [slugs, toggle, commit, known]);
  return <C.Provider value={v}>{children}</C.Provider>;
}

/** Floating tray: shows what is selected and takes you to the comparison. */
export function CompareBar() {
  const { listings } = useSiteData();
  const getListing = (slug: string) => listings.find((l) => l.slug === slug);
  const { slugs, remove, clear } = useCompare();
  const path = usePathname();
  if (!slugs.length || path === "/compare") return null;
  const ready = slugs.length >= 2;
  return (
    <div className={cn("fixed inset-x-3 z-[240] mx-auto flex max-w-xl items-center gap-3 rounded-[16px] bg-ink p-2.5 pl-3 text-ivory shadow-[0_20px_50px_-14px_rgb(0_0_0/0.6)] md:bottom-6 md:left-1/2 md:right-auto md:-translate-x-1/2", /^\/properties\/.+/.test(path) ? "bottom-[76px] lg:bottom-6" : "bottom-[76px] md:bottom-6")} role="region" aria-label="Compare tray">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {Array.from({ length: MAX_COMPARE }).map((_, i) => {
          const l = slugs[i] ? getListing(slugs[i]) : null;
          return l ? (
            <div key={l.slug} className="relative flex min-w-0 flex-1 items-center gap-2 rounded-[10px] bg-white/10 p-1.5 pr-8">
              <span className="relative size-9 shrink-0 overflow-hidden rounded-[6px]"><Image src={pic(l.photos[0]).src} alt="" fill sizes="36px" className="object-cover" /></span>
              <span className="truncate text-[13px] font-semibold">{l.name}</span>
              <button type="button" onClick={() => remove(l.slug)} aria-label={`Remove ${l.name}`} className="absolute right-1 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-white/15"><X className="size-4" /></button>
            </div>
          ) : (
            <div key={i} className="flex flex-1 items-center justify-center rounded-[10px] border border-dashed border-white/30 p-1.5 text-[12px] text-white/60"><span className="truncate">Add one more</span></div>
          );
        })}
      </div>
      <button type="button" onClick={clear} className="hidden px-2 text-[13px] text-white/70 underline underline-offset-4 hover:text-white sm:block">Clear</button>
      <Link href={ready ? `/compare?p=${slugs.join(",")}` : "/properties"} aria-disabled={!ready} className={cn("inline-flex h-11 shrink-0 items-center gap-2 rounded-[10px] px-4 text-sm font-semibold", ready ? "bg-bronze-2 text-ink hover:bg-[#e0c283]" : "bg-white/15 text-white/80")}><CompareIcon className="size-[18px]" />{ready ? "Compare" : "Pick 1 more"}</Link>
    </div>
  );
}
