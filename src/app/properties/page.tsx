import { Suspense } from "react";
import type { Metadata } from "next";
import { Explorer } from "@/components/property/explorer";
import { ListingsSkeleton } from "@/components/site/skeletons";
import { PageHero } from "@/components/site/page-hero";
import { RecentlyViewed } from "@/components/site/recent";

export const metadata: Metadata = { title: "Residential properties in Noida and beyond", description: "Explore residential projects in Noida, Greater Noida, Ghaziabad, Yamuna Expressway and Mohali. Compare by city, developer and property type.", alternates: { canonical: "/properties" }, openGraph: { url: "/properties" } };

export default function PropertiesPage() {
  return (
    <>
      <PageHero title="Find your next home" text="Filter by city, developer and type. Save the ones you like." photo="nimbus-express-park-view-2-1" crumb="Properties" />
      <Suspense fallback={<ListingsSkeleton />}>
        <Explorer />
      </Suspense>
      <RecentlyViewed />
    </>
  );
}
