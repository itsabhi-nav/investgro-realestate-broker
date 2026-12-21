"use client";
// Client-side site data, supplied once by the root layout (server) from the store.
// Client components read this instead of importing static data.ts constants,
// so admin edits (phone, properties, cities, builders) reflect everywhere.

import { createContext, useContext, type ReactNode } from "react";
import type { Listing } from "@/lib/data";
import type { City, SiteSettings } from "@/lib/store";
import { SITE_DEFAULT } from "@/lib/defaults";

export interface SiteData {
  site: SiteSettings;
  listings: Listing[];
  cities: City[];
  builders: string[];
  types: string[];
}

const Ctx = createContext<SiteData>({ site: SITE_DEFAULT, listings: [], cities: [], builders: [], types: ["Apartment"] });

export function SiteDataProvider({ value, children }: { value: SiteData; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSiteData(): SiteData {
  return useContext(Ctx);
}

export function useSite(): SiteSettings {
  return useContext(Ctx).site;
}
