import { LeadButton } from "@/components/site/lead-button";
import { fmtPrice, type Listing } from "@/lib/data";
import { Phone } from "@/components/ui/icons";

/** Price, key facts and one action. Two short rows on phones, one row on desktop. */
export function KeyFacts({ l }: { l: Listing }) {
  const price = l.price == null ? "Price on request" : l.priceMax ? `${fmtPrice(l.price)} to ${fmtPrice(l.priceMax)}` : fmtPrice(l.price);
  const facts: [string, string][] = [["Type", l.type], ["Developer", l.builder]];
  if (l.bhk) facts.push(["BHK", l.bhk]);
  facts.push(["Possession", l.possession ?? "On request"]);
  if (l.rera) facts.push(["RERA", l.rera]);
  return (
    <div className="mb-3 rounded-[16px] border border-line bg-white p-3.5 card-shadow md:mb-6 md:flex md:items-center md:justify-between md:gap-8 md:rounded-[18px] md:p-5">
      <div className="flex items-center justify-between gap-3 md:justify-start md:gap-8">
        <div className="min-w-0"><p className="text-[11px] font-semibold text-muted md:text-[12px]">Starting price</p><p className="text-[1.25rem] font-bold leading-tight tracking-tight text-bronze md:text-[2rem]">{price}</p></div>
        <LeadButton kind="price" property={l.name} variant="forest" className="h-11 shrink-0 px-4 md:hidden"><Phone />Get details</LeadButton>
        <dl className="hidden gap-x-8 gap-y-3 border-l border-line pl-8 md:flex md:flex-wrap">
          {facts.map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-[11px] font-semibold text-muted">{k}</dt><dd className={v === "On request" ? "text-[14px] font-medium text-muted" : "text-[14px] font-bold"}>{v}</dd></div>)}
        </dl>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-x-3 border-t border-line pt-3 md:hidden">
        {facts.slice(0, 3).map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-[10.5px] font-semibold text-muted">{k}</dt><dd className={cn2(v)}>{v}</dd></div>)}
      </dl>
      <LeadButton kind="price" property={l.name} variant="forest" size="lg" className="hidden shrink-0 md:inline-flex"><Phone />Get details</LeadButton>
    </div>
  );
}
const cn2 = (v: string) => (v === "On request" ? "text-[12.5px] font-medium leading-snug text-muted" : "text-[12.5px] font-bold leading-snug");
