"use client";
import { Fragment, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "@/components/ui/icons";
import { useSiteData } from "@/components/site/site-data";
import { Select } from "@/components/ui/field";
import { Button, buttonClass } from "@/components/ui/button";
import { PropertyCard } from "./property-card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Sheet } from "@/components/site/sheet";
import { ConsultStrip } from "@/components/site/consult-strip";

export function Explorer() {
  const { builders: BUILDERS, cities: CITIES, listings: LISTINGS, types: TYPES } = useSiteData();
  const sp = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const get = (k: string) => sp.get(k) ?? "";
  const [q, setQ] = useState(get("q"));
  const [view, setView] = useState<"grid" | "list">("grid");
  const [fopen, setFopen] = useState(false);
  const set = (k: string, v: string) => { const u = new URLSearchParams(sp.toString()); if (v) u.set(k, v); else u.delete(k); router.replace(u.size ? `${path}?${u}` : path, { scroll: false }); };
  useEffect(() => { const t = setTimeout(() => { if (q !== get("q")) set("q", q); }, 250); return () => clearTimeout(t); }, [q]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setQ(get("q")), [sp]); // eslint-disable-line react-hooks/exhaustive-deps

  const city = get("city"), builder = get("builder"), type = get("type"), sort = get("sort");
  const list = useMemo(() => {
    const t = get("q").trim().toLowerCase();
    const r = LISTINGS.filter((l) => (!t || `${l.name} ${l.builder} ${l.locality} ${l.city}`.toLowerCase().includes(t)) && (!city || l.city === city) && (!builder || l.builder === builder) && (!type || l.type === type));
    if (sort === "name") r.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "city") r.sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
    return r;
  }, [sp, LISTINGS, city, builder, type, sort]); // eslint-disable-line react-hooks/exhaustive-deps
  const chips = [["city", city], ["builder", builder], ["type", type], ["q", get("q")]].filter(([, v]) => v);
  const clear = () => { setQ(""); router.replace(path, { scroll: false }); };

  return (
    <>
      <div className="sticky top-16 md:top-[84px] z-[200] border-b border-line bg-white/90 backdrop-blur-xl">
        <div className="mx-auto hidden max-w-[1440px] gap-3 px-6 py-4 md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-12">
          <label className="relative block"><span className="sr-only">Search projects</span><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search project or locality" className="h-12 w-full rounded-[8px] border border-line bg-white pl-11 pr-4 text-[15px] outline-none placeholder:text-muted/80 focus-visible:border-forest focus-visible:ring-4 focus-visible:ring-forest/10" /></label>
          <label><span className="sr-only">City</span><Select value={city} onChange={(e) => set("city", e.target.value)}><option value="">All cities</option>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</Select></label>
          <label><span className="sr-only">Developer</span><Select value={builder} onChange={(e) => set("builder", e.target.value)}><option value="">All developers</option>{BUILDERS.map((b) => <option key={b}>{b}</option>)}</Select></label>
          <label><span className="sr-only">Type</span><Select value={type} onChange={(e) => set("type", e.target.value)}><option value="">Any type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</Select></label>
        </div>
        <div className="md:hidden">
          <div className="flex gap-2 px-4 pt-3">
            <label className="relative block flex-1"><span className="sr-only">Search projects</span><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search project or locality" className="h-12 w-full rounded-[8px] border border-line bg-white pl-11 pr-3 text-[15px] outline-none placeholder:text-muted/80 focus-visible:border-forest focus-visible:ring-4 focus-visible:ring-forest/10" /></label>
            <button type="button" onClick={() => setFopen(true)} aria-label={`Filters${[city, builder, type].filter(Boolean).length ? `, ${[city, builder, type].filter(Boolean).length} active` : ""}`} className="relative grid size-12 place-items-center rounded-[8px] border border-line bg-white"><SlidersHorizontal className="size-5" />{[city, builder, type].filter(Boolean).length > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-bronze text-[11px] font-bold text-white">{[city, builder, type].filter(Boolean).length}</span>}</button>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 [mask-image:linear-gradient(to_right,#000_calc(100%-36px),transparent)]" role="radiogroup" aria-label="City">
            {["", ...CITIES.map((c) => c.name)].map((c) => <button key={c || "all"} type="button" role="radio" aria-checked={city === c} onClick={() => set("city", c)} className={cn("h-10 shrink-0 rounded-[8px] border px-4 text-sm font-semibold transition-colors", city === c ? "border-forest bg-forest text-ivory" : "border-line bg-white")}>{c || "All cities"}</button>)}
          </div>
        </div>
      </div>

      <Sheet open={fopen} onOpenChange={setFopen} title="Filters" side="bottom">
        <div className="grid gap-5 overflow-y-auto px-6 pb-4">
          <label className="grid gap-1.5"><span className="text-[13px] font-semibold text-ink-2">City</span><Select value={city} onChange={(e) => set("city", e.target.value)}><option value="">All cities</option>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</Select></label>
          <label className="grid gap-1.5"><span className="text-[13px] font-semibold text-ink-2">Developer</span><Select value={builder} onChange={(e) => set("builder", e.target.value)}><option value="">All developers</option>{BUILDERS.map((b) => <option key={b}>{b}</option>)}</Select></label>
          <label className="grid gap-1.5"><span className="text-[13px] font-semibold text-ink-2">Property type</span><Select value={type} onChange={(e) => set("type", e.target.value)}><option value="">Any type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</Select></label>
          <label className="grid gap-1.5"><span className="text-[13px] font-semibold text-ink-2">Sort by</span><Select value={sort} onChange={(e) => set("sort", e.target.value)}><option value="">Newest first</option><option value="name">Name</option><option value="city">City</option></Select></label>
        </div>
        <div className="flex gap-3 border-t border-line p-4"><Button variant="line" className="flex-1" onClick={clear}>Clear all</Button><Button variant="forest" className="flex-1" onClick={() => setFopen(false)}>Show {list.length}</Button></div>
      </Sheet>

      <section className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 md:py-12 lg:px-12 lg:py-14">
        <div className="mb-5 flex flex-wrap items-center md:mb-8 justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-3 font-display text-lg md:text-2xl" aria-live="polite">{list.length} {list.length === 1 ? "property" : "properties"}</p>
            <AnimatePresence initial={false}>
              {chips.map(([k, v]) => (
                <motion.button key={k} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} type="button" onClick={() => (k === "q" ? (setQ(""), set("q", "")) : set(k, ""))} className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-forest px-4 text-sm font-semibold text-ivory transition-colors hover:bg-forest-2">
                  {v}<X className="size-3.5" /><span className="sr-only">Remove filter</span>
                </motion.button>
              ))}
            </AnimatePresence>
            {chips.length > 0 && <button type="button" onClick={clear} className="h-9 px-3 text-sm font-semibold underline underline-offset-4 hover:text-bronze">Clear all</button>}
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <label><span className="sr-only">Sort by</span><Select className="min-w-44" value={sort} onChange={(e) => set("sort", e.target.value)}><option value="">Newest first</option><option value="name">Name</option><option value="city">City</option></Select></label>
            <div className="flex rounded-[14px] border border-line bg-white p-1" role="group" aria-label="Layout">
              {([["grid", LayoutGrid], ["list", List]] as const).map(([v, I]) => (
                <button key={v} type="button" aria-pressed={view === v} aria-label={`${v} view`} onClick={() => setView(v)} className={cn("grid size-10 place-items-center rounded-[8px] transition-colors", view === v ? "bg-ink text-ivory" : "hover:bg-ink/5")}><I className="size-4" /></button>
              ))}
            </div>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="grid max-w-xl justify-items-start gap-5 py-16">
            <h2 className="text-5xl">No properties match yet.</h2>
            <p className="text-lg text-ink-2">New projects are added regularly. Tell us what you are looking for and we will search beyond this list.</p>
            <div className="flex gap-3"><Link href="/contact" className={buttonClass({ variant: "forest" })}>Talk to an advisor</Link><Button variant="line" onClick={clear}>Clear filters</Button></div>
          </div>
        ) : (
          <motion.ul layout className={cn("grid gap-x-7 gap-y-6 md:gap-y-12", view === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1")}>
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((l, i) => (
                <Fragment key={l.slug}>
                {i === 4 && <motion.li layout key="cta" className="md:col-span-2 lg:col-span-3"><ConsultStrip title="Can’t decide? Let an advisor shortlist for you." /></motion.li>}
                <motion.li layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 5) * 0.04 }}>
                  <PropertyCard l={l} horizontal={view === "list"} mobileRow priority={i < 3} />
                </motion.li>
                </Fragment>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </section>
    </>
  );
}
