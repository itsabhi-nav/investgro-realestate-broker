"use client";
import { Compare, Download, Heart, Share2 } from "@/components/ui/icons";
import { toast } from "sonner";
import { useShortlist } from "@/components/site/shortlist";
import { useCompare } from "@/components/site/compare";
import { useLead } from "@/components/site/lead";
import { cn } from "@/lib/utils";

const tile = "grid size-10 shrink-0 place-items-center rounded-[10px] border bg-white text-sm font-semibold transition-colors md:flex md:h-11 md:w-auto md:items-center md:gap-2 md:px-5";
const lbl = "hidden md:inline";

/** Save / Compare / Share / Brochure. Labelled on every screen size, so nothing is a guessing game. */
export function DetailActions({ slug, name }: { slug: string; name: string }) {
  const sl = useShortlist(), cmp = useCompare(), lead = useLead();
  const saved = sl.has(slug), inCmp = cmp.has(slug);
  const share = async () => { const url = location.href; try { if (navigator.share) await navigator.share({ title: name, url }); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch {} };
  return (
    <div className="flex shrink-0 gap-1.5 md:flex-wrap md:gap-2" role="group" aria-label="Property actions">
      <button type="button" aria-pressed={saved} title={saved ? "Saved" : "Save"} onClick={() => sl.toggle(slug)} className={cn(tile, saved ? "border-bronze bg-bronze-2/15" : "border-line hover:border-ink")}><Heart weight={saved ? "fill" : "light"} className={cn("size-5", saved && "text-bronze")} /><span className={lbl}>{saved ? "Saved" : "Save"}</span><span className="sr-only md:hidden">{saved ? "Remove from saved" : "Save"}</span></button>
      <button type="button" aria-pressed={inCmp} title="Compare" onClick={() => cmp.toggle(slug)} className={cn(tile, inCmp ? "border-forest bg-forest text-ivory" : "border-line hover:border-ink")}><Compare className="size-5" /><span className={lbl}>{inCmp ? "Added" : "Compare"}</span><span className="sr-only md:hidden">{inCmp ? "Remove from compare" : "Compare"}</span></button>
      <button type="button" onClick={share} title="Share" className={cn(tile, "border-line hover:border-ink")}><Share2 className="size-5" /><span className={lbl}>Share</span><span className="sr-only md:hidden">Share</span></button>
      <button type="button" onClick={() => lead.open("brochure", name)} title="Brochure" className={cn(tile, "border-line hover:border-ink")}><Download className="size-5" /><span className={lbl}>Brochure</span><span className="sr-only md:hidden">Brochure</span></button>
    </div>
  );
}
