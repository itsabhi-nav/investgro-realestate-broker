"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Not needed for first paint, so they load once the browser is idle.
const Palette = dynamic(() => import("./command-palette").then((m) => m.CommandPalette), { ssr: false });
const Smooth = dynamic(() => import("./lenis-scroll").then((m) => m.LenisScroll), { ssr: false });

export function Deferred() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const go = () => setReady(true);
    if ("requestIdleCallback" in window) { const id = window.requestIdleCallback(go, { timeout: 2500 }); return () => window.cancelIdleCallback(id); }
    const t = setTimeout(go, 1500); return () => clearTimeout(t);
  }, []);
  return ready ? <><Palette /><Smooth /></> : null;
}
