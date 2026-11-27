import { Clock, Lock, ShieldCheck } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function TrustRow({ className, dark }: { className?: string; dark?: boolean }) {
  const items = [[ShieldCheck, "Free, no-obligation advice"], [Lock, "Your details stay private"], [Clock, "We call back in working hours"]] as const;
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-medium", dark ? "text-white/75" : "text-ink-2", className)}>
      {items.map(([I, t]) => <li key={t} className="inline-flex items-center gap-1.5"><I className="size-3.5 text-bronze-2" />{t}</li>)}
    </ul>
  );
}
