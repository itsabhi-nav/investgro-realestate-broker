"use client";
import { usePathname } from "next/navigation";

/** Landing pages (/lp/...) and admin (/admin/...) have no site navigation, footer or floating tools. */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return path.startsWith("/lp/") || path === "/admin" || path.startsWith("/admin/") ? null : <>{children}</>;
}
