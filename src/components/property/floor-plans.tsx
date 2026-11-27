"use client";
import { useMemo, useState } from "react";
import { Download, Lock } from "@/components/ui/icons";
import { fmtPrice, type Listing } from "@/lib/data";
import { useLead } from "@/components/site/lead";
import { cn } from "@/lib/utils";

/** With data: BHK filter and unit cards. Without it: a clear, honest request card. */
export function FloorPlans({ l }: { l: Listing }) {
  const lead = useLead();
  const plans = l.floorPlans ?? [];
  const types = useMemo(() => ["All", ...new Set(plans.map((p) => p.bhk))], [plans]);
  const [f, setF] = useState("All");
  const shown = plans.filter((p) => f === "All" || p.bhk === f);
  if (!plans.length)
    return (
      <div className="flex flex-col gap-5 rounded-[18px] border border-dashed border-ink/25 bg-white p-5 md:flex-row md:items-center md:justify-between md:p-7">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-bronze/45 text-bronze"><Lock className="size-6" /></span>
          <div><p className="text-lg font-bold">Floor plans and price list</p><p className="mt-1 max-w-md text-[15px] text-ink-2">Unit sizes, layouts and the latest prices come from the developer. Request them and we will send the current list.</p></div>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row md:shrink-0">
          <button type="button" onClick={() => lead.open("price", l.name)} className="h-12 rounded-[10px] bg-forest px-6 text-sm font-semibold text-ivory hover:bg-forest-2">Get floor plans</button>
          <button type="button" onClick={() => lead.open("brochure", l.name)} className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-ink/25 px-5 text-sm font-semibold hover:border-ink"><Download className="size-[18px]" />Brochure</button>
        </div>
      </div>
    );
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Filter by BHK">{types.map((t) => <button key={t} type="button" role="radio" aria-checked={f === t} onClick={() => setF(t)} className={cn("h-10 rounded-[8px] border px-4 text-sm font-semibold", f === t ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink")}>{t}</button>)}</div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {shown.map((p, i) => (
          <li key={i} className="flex items-center justify-between gap-4 rounded-[16px] border border-line bg-white p-4 md:p-5">
            <div><p className="text-lg font-bold">{p.bhk}</p><p className="text-[14px] text-ink-2">{p.sqft.toLocaleString("en-IN")} sq ft{p.price ? `, ${fmtPrice(p.price)}` : ""}</p></div>
            <button type="button" onClick={() => lead.open("price", `${l.name}, ${p.bhk}`)} className="h-10 shrink-0 rounded-[8px] border border-ink/25 px-4 text-sm font-semibold hover:bg-ink hover:text-ivory">Get plan</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
