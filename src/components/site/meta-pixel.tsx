"use client";
import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function MetaPixelPageViews() {
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = useRef(true);
  useEffect(() => {
    if (initial.current) { initial.current = false; return; }
    if (pathname.startsWith("/admin")) return;
    try {
      const fbq = window.fbq as unknown as { callMethod?: unknown; queue?: unknown } | undefined;
      if (fbq && (fbq.callMethod || Array.isArray(fbq.queue))) window.fbq?.("track", "PageView");
    } catch { /* pixel not ready yet — never break navigation */ }
  }, [pathname, params]);
  return null;
}

declare global { interface Window { fbq?: (...args: string[]) => void } }
