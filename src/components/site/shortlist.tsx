"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { Listing } from "@/lib/data";

type Ctx = { slugs: string[]; has: (s: string) => boolean; toggle: (s: string) => void; open: boolean; setOpen: (o: boolean) => void };
const C = createContext<Ctx | null>(null);
export const useShortlist = () => { const c = useContext(C); if (!c) throw new Error("ShortlistProvider missing"); return c; };

export function ShortlistProvider({ children, catalog = [] }: { children: React.ReactNode; catalog?: Listing[] }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { setSlugs(JSON.parse(localStorage.getItem("investgro:shortlist") || "[]")); } catch {} }, []);
  const toggle = useCallback((s: string) => {
    setSlugs((cur) => {
      const on = cur.includes(s);
      const next = on ? cur.filter((x) => x !== s) : [...cur, s];
      try { localStorage.setItem("investgro:shortlist", JSON.stringify(next)); } catch {}
      const name = catalog.find((l) => l.slug === s)?.name ?? "Property";
      queueMicrotask(() => toast(on ? `${name} removed from shortlist` : `${name} saved to shortlist`));
      return next;
    });
  }, [catalog]);
  const v = useMemo(() => ({ slugs, has: (s: string) => slugs.includes(s), toggle, open, setOpen }), [slugs, toggle, open]);
  return <C.Provider value={v}>{children}</C.Provider>;
}
