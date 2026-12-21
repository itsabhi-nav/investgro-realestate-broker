"use client";
import { MessageCircle, PhoneCall } from "@/components/ui/icons";
import { track, waLinkFor } from "@/lib/contact";
import { useSite } from "./site-data";
import { buttonClass } from "@/components/ui/button";
import { LeadButton } from "./lead-button";
import { cn } from "@/lib/utils";

export function ConsultStrip({ title = "Not sure which project fits you?", text = "Tell us your city and budget. We will shortlist the right projects, free.", className }: { title?: string; text?: string; className?: string }) {
  const site = useSite();
  return (
    <div className={cn("dots-bg flex flex-col gap-5 rounded-[18px] bg-forest p-5 text-ivory md:flex-row md:items-center md:justify-between md:p-8", className)}>
      <div><p className="text-xl font-bold tracking-tight md:text-2xl">{title}</p><p className="mt-1 max-w-xl text-[15px] text-ivory/75">{text}</p></div>
      <div className="flex flex-wrap gap-2.5">
        <LeadButton kind="callback" variant="bronze"><PhoneCall />Get a call back</LeadButton>
        <a href={waLinkFor(site)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "consult_strip" })} className={buttonClass({ variant: "glass" })}><MessageCircle />WhatsApp</a>
      </div>
    </div>
  );
}
