"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/** Thin top bar: starts the moment an internal link is tapped, finishes when the new page is in. */
export function RouteProgress() {
  const path = usePathname();
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  const active = useRef(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finish = () => {
    if (!active.current) return;
    active.current = false;
    if (tick.current) clearInterval(tick.current);
    if (safety.current) clearTimeout(safety.current);
    setP(100); setTimeout(() => { setShow(false); setP(0); }, 350);
  };

  useEffect(() => {
    const start = () => {
      active.current = true; setShow(true); setP(10);
      if (tick.current) clearInterval(tick.current);
      tick.current = setInterval(() => setP((x) => (x < 88 ? x + (92 - x) * 0.07 : x)), 180);
      if (safety.current) clearTimeout(safety.current);
      safety.current = setTimeout(finish, 12000);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      if (u.pathname === location.pathname) return;
      start();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(finish, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div aria-hidden className={`pointer-events-none fixed inset-x-0 top-0 z-[950] h-[3px] transition-opacity duration-300 ${show ? "opacity-100" : "opacity-0"}`}>
      <div className="h-full origin-left bg-bronze-2 shadow-[0_0_10px_rgb(210_174_107/0.7)] transition-transform duration-200 ease-out" style={{ transform: `scaleX(${p / 100})` }} />
    </div>
  );
}
