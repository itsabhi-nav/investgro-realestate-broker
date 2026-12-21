"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "@/components/ui/icons";
import dynamic from "next/dynamic";
import type { LeadKind } from "@/components/property/enquiry-form";
import { Skel } from "./skeletons";

const EnquiryForm = dynamic(() => import("@/components/property/enquiry-form").then((m) => m.EnquiryForm), { ssr: false, loading: () => <div className="grid gap-3" aria-busy><Skel className="h-12" /><Skel className="h-12" /><Skel className="h-12" /></div> });
import { telHrefFor, track, waForPropertyFor, waLinkFor } from "@/lib/contact";
import { useSite } from "./site-data";
import { TrustRow } from "./trust-row";

const META: Record<LeadKind, { title: string; text: string }> = {
  callback: { title: "Request a call back", text: "Leave your number and an advisor will call you." },
  brochure: { title: "Get the brochure", text: "We will send the brochure and latest details to you." },
  price: { title: "Price and floor plans", text: "Prices and unit plans come from the developer. Request them and we will send the latest." },
  visit: { title: "Book a site visit", text: "Pick a day and time. We will confirm it with you." },
  enquiry: { title: "Enquire", text: "Tell us what you need and we will get back to you." },
};
type Ctx = { open: (kind: LeadKind, property?: string) => void };
const C = createContext<Ctx | null>(null);
export const useLead = () => { const c = useContext(C); if (!c) throw new Error("LeadProvider missing"); return c; };

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const site = useSite();
  const telHref = telHrefFor(site);
  const [s, setS] = useState<{ kind: LeadKind; property?: string } | null>(null);
  const [n, setN] = useState(0);
  const open = useCallback((kind: LeadKind, property?: string) => { setN((x) => x + 1); setS({ kind, property }); }, []);
  const v = useMemo(() => ({ open }), [open]);
  const m = s ? META[s.kind] : META.enquiry;
  return (
    <C.Provider value={v}>
      {children}
      <Dialog.Root open={!!s} onOpenChange={(o) => !o && setS(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[700] bg-ink/55 backdrop-blur-sm data-[state=closed]:animate-[overlay-out_.25s_forwards] data-[state=open]:animate-[overlay-in_.3s]" />
          <Dialog.Content aria-describedby={undefined}
            className="fixed inset-x-0 bottom-0 z-[710] max-h-[92dvh] overflow-y-auto rounded-t-[20px] bg-ivory p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] outline-none data-[state=closed]:animate-[sheet-out_.3s_forwards] data-[state=open]:animate-[sheet-in_.45s_cubic-bezier(.16,1,.3,1)] md:inset-auto md:left-1/2 md:top-1/2 md:w-[min(92vw,520px)] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[14px] md:p-9 md:data-[state=closed]:animate-[pop-out_.25s_forwards] md:data-[state=open]:animate-[pop-in_.4s_cubic-bezier(.16,1,.3,1)]">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line md:hidden" aria-hidden />
            <div className="mb-6 flex items-start justify-between gap-4">
              <div><Dialog.Title className="font-display text-xl leading-tight md:text-2xl">{m.title}</Dialog.Title><p className="mt-2 text-[15px] text-ink-2">{s?.property ? `${s.property}. ` : ""}{m.text}</p></div>
              <Dialog.Close aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-ivory"><X className="size-5" /></Dialog.Close>
            </div>
            {s && <EnquiryForm key={n} kind={s.kind} property={s.property} />}
            <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-sm"><span className="text-ink-2">Or reach us now:</span>
              <a href={telHref} onClick={() => track("call_click", { from: "lead_modal" })} className="font-semibold underline underline-offset-4">Call</a>
              <a href={s?.property ? waForPropertyFor(site, s.property) : waLinkFor(site)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "lead_modal" })} className="font-semibold text-[#128C4A] underline underline-offset-4">WhatsApp</a></div>
            <TrustRow className="mt-3" />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </C.Provider>
  );
}
