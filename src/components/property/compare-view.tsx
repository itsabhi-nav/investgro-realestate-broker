"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight, Check, Compare, MessageCircle, Phone, Plus, Share2, X } from "@/components/ui/icons";
import { fmtPrice, pic, type Listing } from "@/lib/data";
import { telHrefFor, track, waForPropertyFor, waLinkFor } from "@/lib/contact";
import { useSite, useSiteData } from "@/components/site/site-data";
import { useCompare } from "@/components/site/compare";
import { useLead } from "@/components/site/lead";
import { PropertyPicker } from "./property-picker";
import { EnquirySidebar } from "./aside";
import { cn } from "@/lib/utils";

type Row = { label: string; get: (l: Listing) => string | undefined; always?: boolean };
const OVERVIEW: Row[] = [
  { label: "Developer", get: (l) => l.builder, always: true }, { label: "City", get: (l) => l.city, always: true }, { label: "Locality", get: (l) => l.locality, always: true },
  { label: "Property type", get: (l) => l.type, always: true }, { label: "Starting price", get: (l) => fmtPrice(l.price), always: true },
];
const FACTS: Row[] = [
  { label: "BHK options", get: (l) => l.bhk }, { label: "Possession", get: (l) => l.possession }, { label: "RERA number", get: (l) => l.rera }, { label: "Status", get: (l) => l.status },
  { label: "Total units", get: (l) => (l.units ? String(l.units) : undefined) }, { label: "Towers", get: (l) => (l.towers ? String(l.towers) : undefined) }, { label: "Floors", get: (l) => (l.floors ? String(l.floors) : undefined) }, { label: "Area (acres)", get: (l) => (l.acres ? String(l.acres) : undefined) },
];

function suggestedPairs(LISTINGS: Listing[]) {
  const out: [Listing, Listing][] = []; const seen = new Set<string>();
  const add = (a: Listing, b: Listing) => { const k = [a.slug, b.slug].sort().join("|"); if (a.slug !== b.slug && !seen.has(k)) { seen.add(k); out.push([a, b]); } };
  const cities = [...new Set(LISTINGS.map((l) => l.city))];
  for (const c of cities) { const g = LISTINGS.filter((l) => l.city === c); for (let i = 0; i < g.length - 1 && i < 2; i++) add(g[i], g[i + 1]); }
  const f = LISTINGS.filter((l) => l.featured); for (let i = 0; i < f.length - 1; i++) add(f[i], f[i + 1]);
  return out.slice(0, 4);
}

function Card({ l, onChange, onRemove, onEnquire }: { l: Listing; onChange: () => void; onRemove: () => void; onEnquire: () => void }) {
  const p = pic(l.photos[0]);
  return (
    <article className="group relative min-w-0 overflow-hidden rounded-[16px] border border-line bg-white card-shadow transition-colors hover:border-bronze-2/70">
      <div className="relative aspect-[16/8] md:aspect-[16/6]"><Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt={p.alt} fill sizes="(min-width:768px) 40vw, 48vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div>
      <div className="absolute right-2 top-2 z-20 flex gap-1.5">
        <button type="button" onClick={onChange} aria-label={`Change ${l.name}`} title="Change" className="grid size-8 place-items-center rounded-full bg-white/95 shadow hover:bg-white"><Compare className="size-4" /></button>
        <button type="button" onClick={onRemove} aria-label={`Remove ${l.name}`} title="Remove" className="grid size-8 place-items-center rounded-full bg-white/95 shadow hover:bg-white"><X className="size-4" /></button>
      </div>
      <div className="flex items-center justify-between gap-2 p-3 md:p-4">
        <div className="min-w-0"><h3 className="text-[14px] font-bold leading-snug md:text-[17px]"><Link href={`/properties/${l.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">{l.name}</Link></h3><p className="mt-0.5 truncate text-[12px] text-muted md:text-[13px]">{l.locality}, {l.city}</p><p className="mt-1 text-[13px] font-bold text-bronze md:text-[15px]">{fmtPrice(l.price)}</p></div>
        <button type="button" onClick={onEnquire} className="relative z-20 hidden h-10 shrink-0 rounded-[10px] bg-forest px-4 text-[13px] font-semibold text-ivory hover:bg-forest-2 md:inline-flex md:items-center">Get price</button>
      </div>
    </article>
  );
}

function Empty({ onAdd }: { onAdd: () => void }) {
  return (
    <button type="button" onClick={onAdd} className="group flex min-h-[170px] w-full flex-col items-center justify-center gap-2.5 rounded-[16px] border-2 border-dashed border-ink/25 bg-white/60 p-4 text-center transition-colors hover:border-forest hover:bg-white md:min-h-[210px]">
      <span className="grid size-12 place-items-center rounded-full border border-bronze/50 text-bronze transition-colors group-hover:bg-bronze-2 group-hover:text-ink"><Plus className="size-6" /></span>
      <span className="text-[14px] font-bold md:text-[15px]">Add a property</span>
      <span className="text-[12px] text-muted">Search and choose</span>
    </button>
  );
}

export function CompareView() {
  const site = useSite();
  const { listings } = useSiteData();
  const getListing = (s: string) => listings.find((l) => l.slug === s);
  const telHref = telHrefFor(site);
  const sp = useSearchParams();
  const { slugs, set, remove, toggle } = useCompare();
  const lead = useLead();
  const [diff, setDiff] = useState(false);
  const [picker, setPicker] = useState<number | null>(null);
  useEffect(() => { const q = sp.get("p"); if (q) set(q.split(",")); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const items = slugs.map((s) => getListing(s)).filter(Boolean) as Listing[];
  const [A, B] = [items[0], items[1]];
  const both = !!(A && B);
  const pairs = useMemo(() => suggestedPairs(listings), [listings]);

  const pick = (slot: number) => (slug: string) => {
    const next = [...slugs]; if (slot < next.length) next[slot] = slug; else next.push(slug);
    set([...new Set(next)]);
  };
  const share = async () => {
    const url = `${location.origin}/compare?p=${slugs.join(",")}`;
    try { if (navigator.share) await navigator.share({ title: "Property comparison", url }); else { await navigator.clipboard.writeText(url); toast("Comparison link copied"); } } catch {}
  };

  const glance = both ? [
    { k: "Developer", same: A.builder === B.builder }, { k: "City", same: A.city === B.city }, { k: "Type", same: A.type === B.type },
  ] : [];
  const factRows = FACTS.filter((r) => items.some((l) => r.get(l)));
  const keep = (r: Row) => !diff || !both || r.get(A) !== r.get(B);
  const ovRows = OVERVIEW.filter(keep);
  const fRows = factRows.filter(keep);
  const sharedAm = both ? A.amenities.filter((x) => B.amenities.includes(x)) : (A?.amenities ?? []);
  const only = (x: Listing, y: Listing) => x.amenities.filter((a) => !y.amenities.includes(a));
  const names = items.map((l) => l.name).join(" and ");

  const grid = "grid grid-cols-2 gap-x-3 md:grid-cols-[170px_1fr_1fr] md:gap-x-6";
  const lab = "col-span-2 pt-3.5 text-[12px] font-semibold text-muted md:col-span-1 md:py-4 md:text-[13px]";
  const Cell = ({ r }: { r: Row }) => {
    const v = [A && r.get(A), B && r.get(B)]; const differs = both && v[0] !== v[1];
    return (
      <div className={grid}>
        <p className={lab}>{r.label}</p>
        {[A, B].map((l, i) => <p key={i} className={cn("min-w-0 rounded-[8px] pb-3.5 text-[14px] font-semibold md:px-3 md:py-4 md:text-[15px]", differs && "bg-bronze-2/12 md:bg-bronze-2/12", !v[i] && "font-normal text-muted")}>{l ? v[i] ?? "On request" : "-"}</p>)}
      </div>
    );
  };
  const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="rounded-[18px] border border-line bg-white px-4 pb-2 pt-4 card-shadow md:px-7 md:pt-6">
      <h2 className="text-[17px] font-bold md:text-xl">{title}</h2><div className="mt-1 divide-y divide-line">{children}</div>
    </section>
  );

  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-32 pt-6 md:px-8 md:pb-24 md:pt-10">
      <div className="mb-5 flex items-start justify-between gap-3 md:mb-8 md:items-end">
        <div className="min-w-0"><h1 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-tight">Compare properties</h1><p className="mt-1.5 max-w-lg text-[15px] text-ink-2">Pick two projects and see what really differs.</p></div>
        {items.length > 0 && <button type="button" onClick={share} aria-label="Share comparison" title="Share comparison" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[10px] border border-line bg-white px-3 text-sm font-semibold hover:border-ink md:px-4"><Share2 className="size-[18px]" /><span className="hidden md:inline">Share comparison</span></button>}
      </div>

      <div className="sticky top-16 z-[150] -mx-4 border-b border-line bg-ivory/95 px-4 pb-3 pt-3 backdrop-blur-xl md:top-[84px] md:-mx-8 md:px-8">
        <div className={grid}>
          <div className="hidden flex-col justify-center md:flex"><p className="font-bold">Your picks</p><p className="text-[13px] text-muted">{items.length} of 2 selected</p></div>
          {[A, B].map((l, i) => l ? <Card key={l.slug} l={l} onChange={() => setPicker(i)} onRemove={() => remove(l.slug)} onEnquire={() => { track("compare_card_enquire", { property: l.name }); lead.open("price", l.name); }} /> : <Empty key={`e${i}`} onAdd={() => setPicker(i)} />)}
        </div>
      </div>

      {!both && (
        <section className="mt-8">
          <h2 className="text-[17px] font-bold md:text-xl">{items.length ? "Add one more to start comparing" : "Not sure where to start?"}</h2>
          <p className="mt-1 text-[14px] text-ink-2">Try one of these popular matchups.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {pairs.map(([a, b]) => (
              <li key={a.slug + b.slug}><button type="button" onClick={() => { set([a.slug, b.slug]); track("compare_suggestion", { a: a.name, b: b.name }); }} className="group flex w-full items-center gap-3 rounded-[14px] border border-line bg-white p-3 text-left transition-colors hover:border-forest">
                <span className="flex -space-x-3">{[a, b].map((x) => <span key={x.slug} className="relative size-11 overflow-hidden rounded-full border-2 border-white bg-sand"><Image src={pic(x.photos[0]).src} alt="" fill sizes="44px" className="object-cover" /></span>)}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-[14px] font-bold">{a.name}</span><span className="block truncate text-[13px] text-muted">vs {b.name}</span></span>
                <ArrowRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-forest" />
              </button></li>
            ))}
          </ul>
        </section>
      )}

      {both && (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-2" aria-label="At a glance">{glance.map((g) => <li key={g.k} className={cn("inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] font-semibold", g.same ? "bg-forest text-ivory" : "bg-sand text-ink-2")}>{g.same && <Check className="size-3.5 text-bronze-2" />}{g.same ? `Same ${g.k.toLowerCase()}` : `Different ${g.k.toLowerCase()}`}</li>)}</ul>
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-semibold">
              <input type="checkbox" checked={diff} onChange={(e) => setDiff(e.target.checked)} className="peer sr-only" />
              <span className="relative h-6 w-11 rounded-full bg-line transition-colors peer-checked:bg-forest peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1d6fd1] after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5" />
              Show differences only
            </label>
          </div>

          <div className="mt-5 grid gap-4 md:gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-x-8">
            <div className="grid gap-4 md:gap-5 lg:col-start-1 lg:row-start-1">
              {ovRows.length > 0 && <Block title="Overview">{ovRows.map((r) => <Cell key={r.label} r={r} />)}</Block>}
              {fRows.length > 0 && <Block title="Project facts">{fRows.map((r) => <Cell key={r.label} r={r} />)}</Block>}
            </div>
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><EnquirySidebar property={names} /></div>
            <div className="grid min-w-0 content-start gap-4 md:gap-5 lg:col-start-1 lg:row-start-2">
            {factRows.length < FACTS.length && !diff && (
              <div className="flex flex-col gap-3 rounded-[16px] border border-dashed border-ink/25 bg-white/70 p-4 md:flex-row md:items-center md:justify-between md:p-5">
                <p className="text-[14px] text-ink-2"><span className="font-bold text-ink">Possession, RERA and floor plans</span> come from the developer. Ask an advisor for both projects.</p>
                <button type="button" onClick={() => lead.open("price", names)} className="h-11 shrink-0 rounded-[10px] bg-forest px-5 text-sm font-semibold text-ivory hover:bg-forest-2">Get details for both</button>
              </div>
            )}
            <Block title="Amenities">
              <div className="grid gap-5 py-4">
                <div><p className="mb-2 text-[12px] font-semibold text-muted">{sharedAm.length === A.amenities.length && sharedAm.length === B.amenities.length ? "Both have the same amenities" : "Both have"}</p><ul className="flex flex-wrap gap-1.5">{sharedAm.map((x) => <li key={x} className="inline-flex items-center gap-1.5 rounded-[8px] bg-sand px-2.5 py-1 text-[12px] font-medium text-ink-2"><Check className="size-3.5 text-forest" />{x}</li>)}</ul></div>
                {[[A, B], [B, A]].some(([x, y]) => only(x, y).length) && (
                  <div className="grid grid-cols-2 gap-x-3 md:gap-x-6">{[[A, B], [B, A]].map(([x, y]) => <div key={x.slug}><p className="mb-2 text-[12px] font-semibold text-muted">Only in {x.name}</p>{only(x, y).length ? <ul className="flex flex-wrap gap-1.5">{only(x, y).map((a) => <li key={a} className="rounded-[8px] bg-forest px-2.5 py-1 text-[12px] font-medium text-ivory">{a}</li>)}</ul> : <p className="text-[13px] text-muted">Nothing extra</p>}</div>)}</div>
                )}
              </div>
            </Block>

            <section className="rounded-[18px] border border-line bg-white p-4 card-shadow md:p-7">
              <h2 className="text-[17px] font-bold md:text-xl">Take the next step</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 md:gap-5">
                {[A, B].map((l) => (
                  <div key={l.slug} className="grid content-start gap-2">
                    <p className="truncate text-[13px] font-bold">{l.name}</p>
                    <button type="button" onClick={() => { track("compare_enquire", { property: l.name }); lead.open("price", l.name); }} className="h-11 rounded-[10px] bg-forest px-2 text-[13px] font-semibold text-ivory hover:bg-forest-2 md:text-sm">Get price details</button>
                    <a href={waForPropertyFor(site, l.name)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "compare", property: l.name })} className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] border border-[#25D366]/60 text-[13px] font-semibold text-[#128C4A] hover:bg-[#25D366] hover:text-white md:text-sm"><MessageCircle className="size-[18px]" />WhatsApp</a>
                    <Link href={`/properties/${l.slug}`} className="inline-flex h-10 items-center justify-center text-[13px] font-semibold underline underline-offset-4">View project</Link>
                  </div>
                ))}
              </div>
            </section>

            <section className="dots-bg flex flex-col gap-5 rounded-[18px] bg-forest p-5 text-ivory md:flex-row md:items-center md:justify-between md:p-8">
              <div><p className="text-xl font-bold tracking-tight md:text-2xl">Still can’t decide?</p><p className="mt-1 max-w-md text-[15px] text-ivory/75">Ask an advisor to compare {A.name} and {B.name} for your budget and needs. It is free.</p></div>
              <div className="flex flex-wrap gap-2.5">
                <button type="button" onClick={() => lead.open("callback", names)} className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-bronze-2 px-5 text-sm font-semibold text-ink hover:bg-[#e0c283]"><Phone className="size-[18px]" />Get a call back</button>
                <a href={waLinkFor(site, `Hi, I am comparing ${A.name} and ${B.name}. Can you help me decide?`)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "compare_help" })} className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/40 px-5 text-sm font-semibold hover:bg-white hover:text-ink"><MessageCircle className="size-[18px]" />WhatsApp</a>
                <a href={telHref} onClick={() => track("call_click", { from: "compare_help" })} className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/40 px-5 text-sm font-semibold hover:bg-white hover:text-ink sm:hidden"><Phone className="size-[18px]" />Call</a>
              </div>
            </section>
            </div>
          </div>
        </>
      )}

      <PropertyPicker open={picker !== null} onOpenChange={(o) => !o && setPicker(null)} taken={slugs} onPick={(s) => picker !== null && pick(picker)(s)} />
    </div>
  );
}
