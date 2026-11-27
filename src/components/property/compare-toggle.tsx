"use client";
import { Compare } from "@/components/ui/icons";
import { useCompare } from "@/components/site/compare";
import { cn } from "@/lib/utils";

export function CompareToggle({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useCompare();
  const on = has(slug);
  return (
    <button type="button" aria-pressed={on} onClick={() => toggle(slug)} className={cn("inline-flex h-11 items-center gap-2 rounded-[10px] border px-3 text-sm sm:px-5 font-semibold transition-colors", on ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink", className)}>
      <Compare className="size-[18px]" /><span className="hidden sm:inline">{on ? "In compare" : "Compare"}</span><span className="sr-only">{on ? "Remove" : "Add"} {name} {on ? "from" : "to"} compare</span>
    </button>
  );
}
