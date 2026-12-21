"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "@/components/ui/icons";
import { useSite } from "@/components/site/site-data";

export function defaultQA(siteName: string): readonly (readonly [string, string])[] { return [
  [`Is there a fee to use ${siteName}?`, "Browsing and advice are free. Talk to us for details on how we work with each developer."],
  ["Can I visit a project before deciding?", "Yes. Choose a day and time on any property page and we will arrange the visit."],
  ["Which documents should I check?", "Ask for the RERA registration, title documents, approvals and the agreement draft. We can help you review them."],
  ["Can you help with a home loan?", "We can introduce you to banks and help you compare offers. Use the loan calculator to plan your instalment."],
]; }
export function Faq({ items: itemsProp }: { items?: readonly (readonly [string, string])[] }) {
  const site = useSite();
  const items = itemsProp ?? defaultQA(site.name);
  return (
    <Accordion.Root type="single" collapsible defaultValue="q0" className="grid gap-3">
      {items.map(([q, a], i) => (
        <Accordion.Item key={q} value={`q${i}`} className="rounded-[14px] border border-line bg-white px-5 card-shadow data-[state=open]:border-bronze-2/60 md:px-6">
          <Accordion.Header>
            <Accordion.Trigger className="group flex min-h-[60px] w-full items-center justify-between gap-6 py-3 text-left font-display text-base md:text-lg">
              {q}<span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color] duration-500 group-hover:bg-ink group-hover:text-ivory group-data-[state=open]:rotate-45"><Plus className="size-5" /></span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"><p className="max-w-xl pb-5 text-[15px] text-ink-2">{a}</p></Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
