import { SITE } from "@/lib/data";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="8" className="fill-current" />
      <path d="M8 24V14l5-3v13M14 24V8l5 3v13M20 24v-9l4 2.5V24" fill="none" stroke="var(--color-bronze-2)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
export function Logo({ className, tone = "auto" }: { className?: string; tone?: "auto" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={tone === "light" ? "text-forest-2" : "text-forest"} />
      <span className="text-[1.35rem] font-bold leading-none tracking-[-0.03em] md:text-[1.5rem]">{SITE.name}</span>
    </span>
  );
}
