import { Building2, CalendarCheck, Home, ListChecks, MapPin, ShieldCheck, Lift } from "@/components/ui/icons";
import { IconBadge } from "@/components/ui/icon-badge";
import type { IconType } from "@/components/ui/icons";
import type { Listing } from "@/lib/data";

export function OverviewStats({ l }: { l: Listing }) {
  const items: [IconType, string, string | number | undefined][] = [
    [Building2, "Developer", l.builder], [Home, "Property type", l.type], [MapPin, "City", l.city], [MapPin, "Locality", l.locality],
    [ListChecks, "BHK options", l.bhk], [CalendarCheck, "Possession", l.possession], [ShieldCheck, "RERA no.", l.rera], [Lift, "Status", l.status],
    [Building2, "Total units", l.units], [Building2, "Towers", l.towers], [Lift, "Floors", l.floors], [MapPin, "Area (acres)", l.acres],
  ];
  const shown = items.filter(([, , v]) => v != null && v !== "");
  return (
    <dl className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
      {shown.map(([Icon, k, v]) => (
        <div key={k} className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-3.5">
          <IconBadge icon={Icon} size="sm" />
          <div className="min-w-0"><dt className="text-[11px] font-semibold text-muted">{k}</dt><dd className="truncate text-[14px] font-bold">{v}</dd></div>
        </div>
      ))}
    </dl>
  );
}
