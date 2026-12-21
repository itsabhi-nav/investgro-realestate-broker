"use client";
import * as Tabs from "@radix-ui/react-tabs";
import { useEffect, useState } from "react";
import { Check, MessageCircle, Phone } from "@/components/ui/icons";
import { telHrefFor, track, waForPropertyFor } from "@/lib/contact";
import { useSite } from "@/components/site/site-data";
import { TrustRow } from "@/components/site/trust-row";
import { EnquiryForm } from "./enquiry-form";

const dark = "[&_label>span:first-child]:text-ivory/85 [&_p.text-muted]:text-ivory/60";

function LeadCard({ property }: { property: string }) {
  const [tab, setTab] = useState("price");
  useEffect(() => { if (location.hash === "#visit") setTab("visit"); }, []);
  return (
    <section id="enquire" aria-labelledby="lead-title" className="scroll-mt-28 overflow-hidden rounded-[20px] bg-forest text-ivory card-shadow-lg">
      <div className="dots-bg border-b border-white/10 px-5 py-5 md:px-6">
        <h2 id="lead-title" className="text-xl font-bold leading-tight tracking-tight md:text-[1.4rem]">Get price and <span className="text-bronze-2">floor plans</span></h2>
        <p className="mt-1.5 text-[14px] text-ivory/75">Share your details. An advisor will call you back during working hours.</p>
      </div>
      <div className="p-5 md:p-6">
        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List aria-label="Request type" className="mb-5 grid grid-cols-2 rounded-[12px] bg-white/10 p-1">
            {[["price", "Get price list"], ["visit", "Book a visit"]].map(([v, t]) => <Tabs.Trigger key={v} value={v} className="h-10 rounded-[9px] text-sm font-semibold text-ivory/75 transition-colors hover:text-white data-[state=active]:bg-white data-[state=active]:text-ink">{t}</Tabs.Trigger>)}
          </Tabs.List>
          <Tabs.Content value="price" className={dark}><EnquiryForm kind="price" property={property} dark qualify /></Tabs.Content>
          <Tabs.Content value="visit" className={dark}><EnquiryForm kind="visit" property={property} dark qualify /></Tabs.Content>
        </Tabs.Root>
        <TrustRow dark className="mt-4" />
      </div>
    </section>
  );
}

function Row({ href, icon, label, value, tone, onClick, external }: { href: string; icon: React.ReactNode; label: string; value: string; tone: string; onClick: () => void; external?: boolean }) {
  return (
    <a href={href} onClick={onClick} {...(external ? { target: "_blank", rel: "noopener" } : {})} className="group flex items-center gap-3.5 rounded-[14px] border border-line bg-white p-3 transition-colors hover:border-ink/40">
      <span className={`grid size-11 shrink-0 place-items-center rounded-[12px] text-white ${tone}`}>{icon}</span>
      <span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold uppercase-none text-muted">{label}</span><span className="block truncate text-[15px] font-bold">{value}</span></span>
      <span aria-hidden className="text-muted transition-transform group-hover:translate-x-0.5">›</span>
    </a>
  );
}

function DirectContact({ property }: { property: string }) {
  const SITE = useSite();
  const telHref = telHrefFor(SITE);
  return (
    <section aria-labelledby="direct-title" className="rounded-[20px] border border-line bg-white p-4 card-shadow md:p-5">
      <h2 id="direct-title" className="mb-3 text-[15px] font-bold">Prefer to talk? Reach us directly</h2>
      <div className="grid gap-2.5">
        <Row href={telHref} onClick={() => track("call_click", { from: "aside", property })} icon={<Phone className="size-5" />} label="Call us now" value={SITE.phone} tone="bg-forest" />
        <Row href={waForPropertyFor(SITE, property)} external onClick={() => track("whatsapp_click", { from: "aside", property })} icon={<MessageCircle className="size-5" />} label="WhatsApp" value="Chat with an advisor" tone="bg-[#25D366]" />
      </div>
    </section>
  );
}

function WhyEnquire() {
  const pts = ["Free, no-obligation advice", "Site visits at a time that suits you", "Guidance on RERA and documents", "Help with your home loan"];
  return (
    <section aria-labelledby="why-title" className="hidden rounded-[20px] bg-ink p-5 text-ivory lg:block">
      <h2 id="why-title" className="mb-3 text-[15px] font-bold text-bronze-2">Why enquire with us</h2>
      <ul className="grid gap-2.5">{pts.map((p) => <li key={p} className="flex items-start gap-2.5 text-[14px] text-ivory/85"><Check className="mt-0.5 size-[18px] shrink-0 text-bronze-2" />{p}</li>)}</ul>
    </section>
  );
}

/** Sidebar stack: lead form, direct contact, reasons to enquire. Sticky on desktop, inline on phones. */
export function EnquirySidebar({ property }: { property: string }) {
  return (
    <div className="grid gap-4 lg:sticky lg:top-28 lg:self-start">
      <LeadCard property={property} />
      <DirectContact property={property} />
      <WhyEnquire />
    </div>
  );
}
