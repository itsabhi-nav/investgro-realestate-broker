"use client";
import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function MetaPixelPageViews() {
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = useRef(true);
  useEffect(() => {
    if (initial.current) { initial.current = false; return; }
    window.fbq?.("track", "PageView");
  }, [pathname, params]);
  return null;
}

declare global { interface Window { fbq?: (...args: string[]) => void } }
