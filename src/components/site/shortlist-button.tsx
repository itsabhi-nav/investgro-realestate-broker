"use client";
import { Heart } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { useShortlist } from "./shortlist";

export function ShortlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useShortlist();
  const on = has(slug);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? `Remove ${name} from shortlist` : `Save ${name} to shortlist`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(slug); }}
      className={cn("relative z-20 grid size-11 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition-[transform,background-color] duration-300 hover:scale-110 hover:bg-white active:scale-95", className)}>
      <Heart weight={on ? "fill" : "light"} className={cn("size-5 transition-colors", on && "text-bronze")} />
    </button>
  );
}
