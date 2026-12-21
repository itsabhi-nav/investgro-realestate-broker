"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Heart, Menu, MessageCircle, Phone, Search, Trash2 } from "@/components/ui/icons";
import { track, waLinkFor } from "@/lib/contact";
import { pic, fmtPrice } from "@/lib/data";
import { useSiteData } from "./site-data";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { Sheet } from "./sheet";
import { useShortlist } from "./shortlist";
import { useCompare } from "./compare";
import { useLead } from "./lead";
import { Logo } from "./logo";

const NAV = [["/", "Home"], ["/properties", "Properties"], ["/compare", "Compare"], ["/about", "About"], ["/contact", "Contact"]] as const;

export function Header() {
  const path = usePathname();
  const [y, setY] = useState(0);
  const [menu, setMenu] = useState(false);
  const { slugs, open, setOpen, toggle } = useShortlist();
  const lead = useLead();
  const cmp = useCompare();
  const { site: SITE, listings } = useSiteData();
  const getListing = (s: string) => listings.find((l) => l.slug === s);
  useEffect(() => { const f = () => setY(window.scrollY); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => setMenu(false), [path]);
  const overHero = path === "/" && y < 60;
  return (
    <>
      <div className="hidden bg-forest text-[13px] text-ivory/90 md:block">
        <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <div className="flex gap-6"><a className="inline-flex items-center gap-2 hover:text-white" href={`tel:${SITE.phone.replace(/\s/g, "")}`}><Phone className="size-3.5" />{SITE.phone}</a><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
          <div className="flex gap-6"><span>{SITE.hours}</span><button type="button" onClick={() => lead.open("callback")} className="font-semibold hover:text-white">Request a call back</button><Link className="font-semibold hover:text-white" href="/contact#visit">Book a site visit</Link></div>
        </div>
      </div>
      <header className={cn("sticky top-0 z-[300] transition-[background-color,box-shadow,color] duration-500", overHero ? "-mb-16 md:-mb-[84px] bg-transparent text-white" : "bg-ivory/85 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl")}>
        <div className="mx-auto flex h-16 md:h-[84px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <Link href="/" aria-label={`${SITE.name} home`} onClick={(e) => { if (path === "/") { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0, { force: true }) : window.scrollTo({ top: 0, behavior: "smooth" }); } }}><Logo className={overHero ? "[&_svg]:text-white/20" : ""} /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {NAV.map(([h, t]) => {
              const active = h === "/" ? path === "/" : path.startsWith(h);
              return (
                <Link key={h} href={h} className="relative py-2 text-[15px] font-semibold">
                  {t}{h === "/compare" && cmp.slugs.length > 0 && <span className="ml-1.5 inline-grid size-[18px] place-items-center rounded-full bg-bronze-2 text-[11px] font-bold text-ink">{cmp.slugs.length}</span>}
                  {active && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-bronze-2" />}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => window.dispatchEvent(new Event("investgro:search"))} aria-label="Search (Ctrl K)" className={cn("hidden h-11 items-center gap-2 rounded-[8px] border px-4 text-sm transition-colors sm:flex", overHero ? "border-white/40 hover:bg-white/15" : "border-line hover:bg-ink/5")}>
              <Search className="size-4" /><span className="opacity-80">Search</span><kbd className="rounded border border-current/30 px-1.5 text-[11px] opacity-70">⌘K</kbd>
            </button>
            <button type="button" onClick={() => window.dispatchEvent(new Event("investgro:search"))} aria-label="Search" className="grid size-11 place-items-center rounded-full sm:hidden"><Search className="size-5" /></button>
            <button type="button" onClick={() => setOpen(true)} aria-label={`Shortlist, ${slugs.length} saved`} className="relative grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10">
              <Heart className="size-5" />
              {slugs.length > 0 && <span className="absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-bronze text-[11px] font-bold text-white">{slugs.length}</span>}
            </button>
            <a href={waLinkFor(SITE)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "header" })} aria-label="Chat on WhatsApp" className="hidden size-11 place-items-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105 md:grid"><MessageCircle className="size-5" /></a>
            <span className="hidden md:inline-flex"><Link href="/contact" className={buttonClass({ variant: overHero ? "glass" : "forest", size: "sm" })}>Enquire now</Link></span>
            <button type="button" onClick={() => setMenu(true)} aria-label="Open menu" className="grid size-11 place-items-center rounded-full md:hidden"><Menu className="size-6" /></button>
          </div>
        </div>
      </header>

      <Sheet open={menu} onOpenChange={setMenu} title={SITE.name} side="full">
        <nav aria-label="Mobile" className="grid px-6">
          {NAV.map(([h, t], i) => (
            <motion.div key={h} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
              <Link href={h} className="flex items-center justify-between border-b border-line py-4 font-display text-3xl">{t}</Link>
            </motion.div>
          ))}
        </nav>
        <div className="mt-auto grid gap-3 p-6">
          <Link href="/contact#visit" className={buttonClass({ variant: "forest", size: "lg" })}>Book a site visit</Link>
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={buttonClass({ variant: "line", size: "lg" })}>Call {SITE.phone}</a>
        </div>
      </Sheet>

      <Sheet open={open} onOpenChange={setOpen} title={`Shortlist (${slugs.length})`}>
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {slugs.length === 0 ? (
            <div className="grid gap-4 pt-10"><p className="font-display text-2xl">Nothing saved yet.</p><p className="text-ink-2">Tap the heart on any property to keep it here while you compare.</p><Link href="/properties" onClick={() => setOpen(false)} className={buttonClass({ variant: "forest", className: "w-fit" })}>Browse properties</Link></div>
          ) : (
            <ul className="grid gap-4">
              {slugs.map((s) => { const l = getListing(s); if (!l) return null; const p = pic(l.photos[0]); return (
                <li key={s} className="flex gap-4 rounded-[14px] bg-white p-3">
                  <Link href={`/properties/${l.slug}`} onClick={() => setOpen(false)} className="relative size-24 shrink-0 overflow-hidden rounded-[8px]"><Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt="" fill sizes="96px" className="object-cover" /></Link>
                  <div className="min-w-0 flex-1"><Link href={`/properties/${l.slug}`} onClick={() => setOpen(false)} className="font-display text-xl leading-tight hover:underline">{l.name}</Link><p className="text-sm text-muted">{l.builder}, {l.city}</p><p className="mt-1 text-sm font-semibold">{fmtPrice(l.price)}</p></div>
                  <button type="button" aria-label={`Remove ${l.name}`} onClick={() => toggle(s)} className="grid size-10 place-items-center self-start rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"><Trash2 className="size-4" /></button>
                </li>); })}
            </ul>
          )}
        </div>
        {slugs.length > 0 && <div className="border-t border-line p-6"><Link href={`/contact?property=${encodeURIComponent(slugs.map((s) => getListing(s)?.name).join(", "))}#enquire`} onClick={() => setOpen(false)} className={buttonClass({ variant: "forest", size: "lg", className: "w-full" })}>Enquire about these</Link></div>}
      </Sheet>
    </>
  );
}
