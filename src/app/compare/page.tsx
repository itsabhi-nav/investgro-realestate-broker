import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/site/skeletons";
import { CompareView } from "@/components/property/compare-view";

export const metadata: Metadata = { title: "Compare properties", description: "Compare two projects side by side: developer, location, type, price and amenities.", alternates: { canonical: "/compare" }, openGraph: { url: "/compare" } };
export default function ComparePage() {
  return <Suspense fallback={<PageSkeleton />}><CompareView /></Suspense>;
}
