"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import { pic } from "@/lib/data";
import { useSiteData } from "@/components/site/site-data";
import { cn } from "@/lib/utils";

export function Cities() {
  const { cities: CITIES, listings: LISTINGS } = useSiteData();
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="hidden h-[540px] gap-3 lg:flex" onMouseLeave={() => undefined}>
        {CITIES.map((c, i) => {
          const p = pic(c.photo), on = i === active, count = LISTINGS.filter((l) => l.city === c.name).length;
          return (
            <Link key={c.name} href={`/properties?city=${encodeURIComponent(c.name)}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`${c.name}, ${count} ${count === 1 ? "property" : "properties"}`}
              className={cn("group relative overflow-hidden rounded-[14px] bg-ink text-white transition-[flex-grow] duration-700 ease-out-expo", on ? "flex-[4.2]" : "flex-1")} style={{ flexBasis: 0 }}>
              <Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className={cn("object-cover transition-transform duration-[1400ms] ease-out-expo", on ? "scale-100" : "scale-110")} />
              <div className={cn("absolute inset-0 transition-colors duration-700", on ? "bg-gradient-to-t from-ink/80 via-transparent to-transparent" : "bg-ink/45")} />
              <div className="absolute inset-x-0 bottom-0 grid gap-2 p-7">
                <span className={cn("font-display leading-none transition-[font-size] duration-700 ease-out-expo", on ? "text-3xl" : "text-lg [writing-mode:vertical-rl] rotate-180 self-end")}>{c.name}</span>
                <div className={cn("grid gap-3 overflow-hidden transition-[opacity,max-height] duration-700 ease-out-expo", on ? "max-h-40 opacity-100" : "max-h-0 opacity-0")}>
                  <p className="max-w-xs text-white/85">{c.note}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">{count ? `${count} ${count === 1 ? "project" : "projects"}` : "Ask our advisors"}<ArrowUpRight className="size-4" /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
        {CITIES.map((c) => {
          const p = pic(c.photo), count = LISTINGS.filter((l) => l.city === c.name).length;
          return (
            <Link key={c.name} href={`/properties?city=${encodeURIComponent(c.name)}`} className="group relative aspect-[4/3.6] overflow-hidden rounded-[14px] bg-ink text-white">
              <Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt="" fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3"><p className="font-display text-base">{c.name}</p><p className="text-[12px] text-white/80">{count ? `${count} ${count === 1 ? "project" : "projects"}` : "Ask an advisor"}</p></div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
