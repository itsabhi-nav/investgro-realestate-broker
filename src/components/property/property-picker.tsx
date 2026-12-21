"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Search, X } from "@/components/ui/icons";
import { pic } from "@/lib/data";
import { useSiteData } from "@/components/site/site-data";
import { cn } from "@/lib/utils";

/** Searchable chooser: bottom sheet on phones, centred dialog on desktop. */
export function PropertyPicker({ open, onOpenChange, taken, onPick }: { open: boolean; onOpenChange: (o: boolean) => void; taken: string[]; onPick: (slug: string) => void }) {
  const { listings: LISTINGS } = useSiteData();
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const cities = useMemo(() => [...new Set(LISTINGS.map((l) => l.city))], [LISTINGS]);
  const list = LISTINGS.filter((l) => (!city || l.city === city) && `${l.name} ${l.builder} ${l.locality} ${l.city}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Dialog.Root open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) { setQ(""); setCity(""); } }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[700] bg-ink/55 backdrop-blur-sm data-[state=closed]:animate-[overlay-out_.25s_forwards] data-[state=open]:animate-[overlay-in_.3s]" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-x-0 bottom-0 z-[710] flex max-h-[88dvh] flex-col rounded-t-[20px] bg-ivory outline-none data-[state=closed]:animate-[sheet-out_.3s_forwards] data-[state=open]:animate-[sheet-in_.45s_cubic-bezier(.16,1,.3,1)] md:inset-auto md:left-1/2 md:top-1/2 md:h-[min(640px,86vh)] md:w-[min(92vw,560px)] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[20px] md:data-[state=closed]:animate-[pop-out_.25s_forwards] md:data-[state=open]:animate-[pop-in_.4s_cubic-bezier(.16,1,.3,1)]">
          <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-line md:hidden" aria-hidden />
          <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-4 md:px-6">
            <Dialog.Title className="text-xl font-bold">Choose a property</Dialog.Title>
            <Dialog.Close aria-label="Close" className="grid size-10 place-items-center rounded-full border border-line hover:bg-ink hover:text-ivory"><X className="size-5" /></Dialog.Close>
          </div>
          <div className="px-5 md:px-6">
            <label className="relative block"><span className="sr-only">Search properties</span><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, city or developer" className="h-12 w-full rounded-[10px] border border-line bg-white pl-11 pr-4 text-[15px] outline-none focus-visible:border-forest focus-visible:ring-4 focus-visible:ring-forest/10" /></label>
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 [mask-image:linear-gradient(to_right,#000_calc(100%-28px),transparent)]">
              {["", ...cities].map((c) => <button key={c || "all"} type="button" onClick={() => setCity(c)} className={cn("h-9 shrink-0 rounded-[8px] border px-3.5 text-[13px] font-semibold", city === c ? "border-forest bg-forest text-ivory" : "border-line bg-white")}>{c || "All"}</button>)}
            </div>
          </div>
          <ul className="mt-2 flex-1 overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-4">
            {list.length === 0 && <li className="px-3 py-10 text-center text-muted">No property matches. Try another name.</li>}
            {list.map((l) => {
              const p = pic(l.photos[0]); const t = taken.includes(l.slug);
              return (
                <li key={l.slug}>
                  <button type="button" disabled={t} onClick={() => { onPick(l.slug); onOpenChange(false); }} className="flex w-full items-center gap-3.5 rounded-[14px] p-2.5 text-left transition-colors hover:bg-white disabled:opacity-60 disabled:hover:bg-transparent">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-[10px] bg-sand"><Image src={p.src} alt="" fill sizes="64px" className="object-cover" /></span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-bold">{l.name}</span><span className="block truncate text-[13px] text-muted">{l.builder}, {l.locality}, {l.city}</span></span>
                    {t ? <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-forest"><Check className="size-4" />Added</span> : <span className="rounded-[8px] border border-line px-3 py-1.5 text-[13px] font-semibold">Add</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
