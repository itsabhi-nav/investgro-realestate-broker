"use client";
import * as Tabs from "@radix-ui/react-tabs";
import { useEffect, useState } from "react";
import { EnquiryForm } from "@/components/property/enquiry-form";

export function ContactTabs({ property }: { property?: string }) {
  const [tab, setTab] = useState("enquire");
  useEffect(() => { if (location.hash === "#visit") setTab("visit"); }, []);
  return (
    <Tabs.Root id="visit" value={tab} onValueChange={setTab} className="rounded-[14px] bg-white p-5 card-shadow-lg md:p-9">
      <Tabs.List aria-label="Contact options" className="mb-8 grid grid-cols-2 border-b border-line">
        {[["enquire", "Enquire"], ["visit", "Schedule a visit"]].map(([v, t]) => <Tabs.Trigger key={v} value={v} className="-mb-px h-12 border-b-2 border-transparent font-semibold text-muted transition-colors hover:text-ink data-[state=active]:border-bronze data-[state=active]:text-ink">{t}</Tabs.Trigger>)}
      </Tabs.List>
      <Tabs.Content value="enquire"><EnquiryForm pickProperty property={property} /></Tabs.Content>
      <Tabs.Content value="visit"><EnquiryForm kind="visit" pickProperty property={property} /></Tabs.Content>
    </Tabs.Root>
  );
}
