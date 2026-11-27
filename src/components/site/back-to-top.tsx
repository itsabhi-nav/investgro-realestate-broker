"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Appears after a little scrolling; one tap returns to the top of the page. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  const go = () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis && !reduce) window.__lenis.scrollTo(0, { force: true });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Safety net: if anything interrupted the animation, land on the top anyway.
    setTimeout(() => { if (window.scrollY > 2) window.scrollTo(0, 0); }, 1300);
  };
  return (
    <button type="button" onClick={go} aria-label="Back to top" tabIndex={show ? 0 : -1}
      className={cn("fixed right-4 z-[245] grid size-11 place-items-center rounded-full bg-ink/90 text-ivory shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] backdrop-blur transition-[opacity,transform,background-color] duration-300 hover:bg-forest max-md:bottom-[84px] md:bottom-[92px] md:right-6", show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0")}>
      <ArrowUp className="size-5" />
    </button>
  );
}
