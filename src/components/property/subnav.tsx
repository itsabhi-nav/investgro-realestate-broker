"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ITEMS = [["overview", "Overview"], ["plans", "Floor plans"], ["amenities", "Amenities"], ["location", "Location"], ["developer", "Developer"], ["loan", "Loan"], ["faq", "FAQs"]];
export function SubNav() {
  const [a, setA] = useState("overview");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    ITEMS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="On this page" className="sticky top-16 z-[150] border-b border-line bg-ivory/90 backdrop-blur-xl md:top-[84px]">
      <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-6 overflow-x-auto px-5 [mask-image:linear-gradient(to_right,#000_calc(100%-32px),transparent)] md:gap-8 md:px-8 md:[mask-image:none] lg:px-12">
        {ITEMS.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={a === id} className={cn("relative inline-flex h-12 shrink-0 items-center whitespace-nowrap text-[14px] font-semibold transition-colors md:h-14 md:text-[15px]", a === id ? "text-ink" : "text-muted hover:text-ink")}>{t}{a === id && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-bronze-2" />}</a>)}
      </div>
    </nav>
  );
}
