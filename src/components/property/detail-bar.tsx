"use client";
import { MessageCircle, Phone } from "@/components/ui/icons";
import { telHrefFor, track, waForPropertyFor } from "@/lib/contact";
import { useSite } from "@/components/site/site-data";
import { buttonClass } from "@/components/ui/button";
import { LeadButton } from "@/components/site/lead-button";

export function DetailBar({ property }: { property: string }) {
  const site = useSite();
  const telHref = telHrefFor(site);
  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-[250] flex gap-2 border-t border-line bg-white/95 p-3 backdrop-blur-xl lg:hidden">
      <a href={telHref} onClick={() => track("call_click", { from: "detail_bar", property })} className={buttonClass({ variant: "line", size: "icon", className: "size-12 shrink-0" })} aria-label="Call us"><Phone /></a>
      <a href={waForPropertyFor(site, property)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "detail_bar", property })} className={buttonClass({ variant: "line", size: "icon", className: "size-12 shrink-0 border-[#25D366] text-[#128C4A] hover:border-[#25D366] hover:bg-[#25D366] hover:text-white" })} aria-label="Chat on WhatsApp"><MessageCircle /></a>
      <LeadButton kind="price" property={property} variant="forest" className="h-12 flex-1">Get price details</LeadButton>
    </div>
  );
}
