import { MapPin } from "@/components/ui/icons";
import { IconBadge } from "@/components/ui/icon-badge";
import type { Listing } from "@/lib/data";

export function Nearby({ items }: { items: NonNullable<Listing["nearby"]> }) {
  return (
    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
      {items.map((n) => (
        <li key={n.name} className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-3.5 text-[#141310]">
          <IconBadge icon={MapPin} size="sm" />
          <div className="min-w-0 flex-1"><p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6d6a63]">{n.kind}</p><p className="text-[14px] font-bold leading-snug">{n.name}</p></div>
          <span className="shrink-0 text-[14px] font-bold text-bronze">{n.km} km</span>
        </li>
      ))}
    </ul>
  );
}
