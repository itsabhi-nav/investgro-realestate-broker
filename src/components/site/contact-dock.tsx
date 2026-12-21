"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, PhoneCall, X } from "@/components/ui/icons";
import { telHrefFor, track, waLinkFor } from "@/lib/contact";
import { useSite } from "./site-data";
import { useLead } from "./lead";
import { cn } from "@/lib/utils";

/** Desktop floating contact: one tap to chat, call or ask for a call back. */
export function ContactDock() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const lead = useLead();
  const site = useSite();
  const telHref = telHrefFor(site);
  useEffect(() => { const f = () => setShown(window.scrollY > 360); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  if (/^\/properties\/.+/.test(path)) return null; // property pages already show the contact card
  if (!shown && !open) return null;
  const item = "flex h-12 items-center gap-3 rounded-[12px] bg-white px-4 text-sm font-semibold text-ink card-shadow-lg transition-colors hover:bg-sand";
  return (
    <div className="fixed bottom-6 right-6 z-[250] hidden flex-col items-end gap-3 md:flex">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.97 }} transition={{ duration: 0.25 }} className="grid gap-2">
            <a href={waLinkFor(site)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "dock" })} className={item}><span className="grid size-8 place-items-center rounded-full bg-[#25D366] text-white"><MessageCircle className="size-4" /></span>Chat on WhatsApp</a>
            <a href={telHref} onClick={() => track("call_click", { from: "dock" })} className={item}><span className="grid size-8 place-items-center rounded-full bg-forest text-bronze-2"><Phone className="size-4" /></span>Call us now</a>
            <button type="button" onClick={() => { setOpen(false); lead.open("callback"); }} className={item}><span className="grid size-8 place-items-center rounded-full bg-bronze-2 text-ink"><PhoneCall className="size-4" /></span>Request a call back</button>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cn("flex h-14 items-center gap-3 rounded-full bg-forest pl-5 pr-6 font-semibold text-ivory shadow-[0_18px_40px_-14px_rgb(15_44_37/0.8)] transition-colors hover:bg-forest-2")}>
        {open ? <X className="size-5" /> : <span className="relative grid size-6 place-items-center"><MessageCircle className="size-5 text-bronze-2" /><span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-[#25D366]" /></span>}
        {open ? "Close" : "Talk to an advisor"}
      </button>
    </div>
  );
}
