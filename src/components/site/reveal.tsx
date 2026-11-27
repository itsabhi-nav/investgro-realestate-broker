"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades content in as you scroll to it. Content is visible by default (server HTML, slow networks,
 * no JavaScript); only things below the fold are hidden after the page is ready, then revealed.
 */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    el.dataset.reveal = "hidden";
    el.style.transitionDelay = `${delay}s`;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.reveal = "shown"; io.disconnect(); } }, { rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <div ref={ref} className={cn("reveal", className)}>{children}</div>;
}

export function SectionHead({ title, text, action, dark }: { title: string; text?: string; action?: React.ReactNode; dark?: boolean }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-3 md:mb-12 md:gap-5">
      <Reveal className="min-w-0 max-w-xl">
        <span className="gold-rule mb-4" />
        <h2 className={cn("text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]", dark && "text-ivory")}>{title}</h2>
        {text && <p className={cn("mt-3 text-[15px] md:text-base", dark ? "text-ivory/70" : "text-ink-2")}>{text}</p>}
      </Reveal>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
