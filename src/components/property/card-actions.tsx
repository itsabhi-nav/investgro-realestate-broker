"use client";
import { MessageCircle } from "@/components/ui/icons";
import { track, waForPropertyFor } from "@/lib/contact";
import { useSite } from "@/components/site/site-data";
import { Compare } from "@/components/ui/icons";
import { useCompare } from "@/components/site/compare";
import { useLead } from "@/components/site/lead";
import { cn } from "@/lib/utils";

/** Per-card lead actions. Sits above the card's full-area link (z-20). */
export function CardActions({ name, slug }: { name: string; slug: string }) {
  const site = useSite();
  const lead = useLead();
  const { has, toggle } = useCompare();
  const on = has(slug);
  return (
    <div className="relative z-20 grid grid-cols-[1fr_auto_auto] gap-2">
      <button type="button" onClick={() => { track("card_enquire", { property: name }); lead.open("enquiry", name); }} className="h-10 rounded-[8px] bg-forest px-3 text-[13px] font-semibold text-ivory transition-colors hover:bg-forest-2">Enquire now</button>
      <a href={waForPropertyFor(site, name)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "card", property: name })} aria-label={`Chat about ${name} on WhatsApp`} className="grid size-10 place-items-center rounded-[8px] border border-[#25D366]/50 text-[#128C4A] transition-colors hover:bg-[#25D366] hover:text-white"><MessageCircle className="size-[18px]" /></a>
      <button type="button" aria-pressed={on} aria-label={on ? `Remove ${name} from compare` : `Compare ${name}`} onClick={() => toggle(slug)} className={cn("grid size-10 place-items-center rounded-[8px] border transition-colors", on ? "border-forest bg-forest text-ivory" : "border-line text-ink-2 hover:border-ink hover:text-ink")}><Compare className="size-[18px]" /></button>
    </div>
  );
}
