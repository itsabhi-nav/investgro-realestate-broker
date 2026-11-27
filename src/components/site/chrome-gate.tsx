"use client";
import { usePathname } from "next/navigation";

/** Landing pages (/lp/...) are distraction free: no site navigation, footer or floating tools. */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/lp/") ? null : <>{children}</>;
}
