"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import type { Listing } from "@/lib/data";
import { PropertyCard } from "@/components/property/property-card";

export function Carousel({ items }: { items: Listing[] }) {
  const [ref, api] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });
  const [p, setP] = useState(0);
  const [can, setCan] = useState({ prev: false, next: true });
  const upd = useCallback(() => {
    if (!api) return;
    setP(Math.max(0, Math.min(1, api.scrollProgress())));
    setCan({ prev: api.canScrollPrev(), next: api.canScrollNext() });
  }, [api]);
  useEffect(() => { if (!api) return; upd(); api.on("scroll", upd).on("reInit", upd); return () => { api.off("scroll", upd).off("reInit", upd); }; }, [api, upd]);
  return (
    <div>
      <div ref={ref} className="-mx-1 -my-3 cursor-grab overflow-hidden px-1 py-3 active:cursor-grabbing" role="region" aria-roledescription="carousel" aria-label="Newly added properties">
        <div className="flex gap-6">
          {items.map((l) => <div key={l.slug} className="min-w-0 shrink-0 basis-[68%] sm:basis-[40%] lg:basis-[28%]"><PropertyCard l={l} sizes="(min-width:1024px) 28vw, 80vw" /></div>)}
        </div>
      </div>
      <div className="mt-6 flex items-center gap-5 md:mt-10">
        <div className="h-[2px] flex-1 bg-line"><div className="h-full origin-left bg-bronze transition-transform duration-300" style={{ transform: `scaleX(${Math.max(0.12, p)})` }} /></div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" disabled={!can.prev} onClick={() => api?.scrollPrev()} className="grid size-12 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink"><ArrowLeft className="size-5" /></button>
          <button type="button" aria-label="Next" disabled={!can.next} onClick={() => api?.scrollNext()} className="grid size-12 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink"><ArrowRight className="size-5" /></button>
        </div>
      </div>
    </div>
  );
}
