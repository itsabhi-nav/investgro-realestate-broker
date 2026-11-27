import type { IconType } from "./icons";
import { cn } from "@/lib/utils";

/** A hairline ring with a light-weight icon. Replaces the filled icon tiles. */
export function IconBadge({ icon: I, className, dark, size = "md" }: { icon: IconType; className?: string; dark?: boolean; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full border", dark ? "border-bronze-2/45 text-bronze-2" : "border-bronze/45 text-bronze", size === "sm" ? "size-9" : size === "lg" ? "size-14" : "size-11", className)}>
      <I className={size === "sm" ? "size-[18px]" : size === "lg" ? "size-7" : "size-[22px]"} />
    </span>
  );
}
