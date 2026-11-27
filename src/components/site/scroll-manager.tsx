"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global { interface Window { __lenis?: { scrollTo: (t: number, o?: { immediate?: boolean; force?: boolean }) => void } } }

/** Every page change starts at the top, or at its #anchor. Tiny, so it is not deferred. */
export function ScrollManager() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const hash = window.location.hash;
    if (first.current) { first.current = false; if (!hash) return; }
    const go = () => {
      const el = hash ? document.querySelector(hash) : null;
      const y = el ? el.getBoundingClientRect().top + window.scrollY - 110 : 0;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else window.scrollTo(0, y);
    };
    go();
    const t = setTimeout(go, 120);
    return () => clearTimeout(t);
  }, [path]);
  return null;
}
