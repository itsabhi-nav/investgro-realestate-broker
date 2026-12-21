"use client";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Building2, MapPin, Search, Briefcase } from "@/components/ui/icons";
import { useSiteData } from "./site-data";

export function CommandPalette() {
  const { cities: CITIES, builders: BUILDERS, listings: LISTINGS } = useSiteData();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } };
    const ev = () => setOpen(true);
    window.addEventListener("keydown", key); window.addEventListener("investgro:search", ev);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("investgro:search", ev); };
  }, []);
  const go = (href: string) => { setOpen(false); router.push(href); };
  const item = "flex cursor-pointer items-center gap-3 rounded-[8px] px-3 py-3 text-[15px] aria-selected:bg-forest aria-selected:text-ivory";
  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Search" overlayClassName="fixed inset-0 z-[500] bg-ink/50 backdrop-blur-sm" contentClassName="fixed left-1/2 top-[14vh] z-[510] w-[min(92vw,640px)] -translate-x-1/2 overflow-hidden rounded-[14px] bg-ivory shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-5"><Search className="size-5 text-muted" /><Command.Input autoFocus placeholder="Search projects, cities or developers" className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-muted" /></div>
      <Command.List className="max-h-[52vh] overflow-y-auto p-2">
        <Command.Empty className="px-4 py-10 text-center text-muted">Nothing found. Try another name.</Command.Empty>
        <Command.Group heading="Projects" className="px-2 py-2 text-xs font-semibold text-muted">
          {LISTINGS.map((l) => <Command.Item key={l.slug} value={`${l.name} ${l.builder} ${l.city} ${l.locality}`} onSelect={() => go(`/properties/${l.slug}`)} className={item}><Building2 className="size-4" /><span className="font-semibold">{l.name}</span><span className="ml-auto text-sm opacity-70">{l.city}</span></Command.Item>)}
        </Command.Group>
        <Command.Group heading="Cities" className="px-2 py-2 text-xs font-semibold text-muted">
          {CITIES.map((c) => <Command.Item key={c.name} value={`city ${c.name}`} onSelect={() => go(`/properties?city=${encodeURIComponent(c.name)}`)} className={item}><MapPin className="size-4" />{c.name}</Command.Item>)}
        </Command.Group>
        <Command.Group heading="Developers" className="px-2 py-2 text-xs font-semibold text-muted">
          {BUILDERS.map((b) => <Command.Item key={b} value={`developer ${b}`} onSelect={() => go(`/properties?builder=${encodeURIComponent(b)}`)} className={item}><Briefcase className="size-4" />{b}</Command.Item>)}
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
