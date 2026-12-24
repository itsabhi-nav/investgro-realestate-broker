import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getListings } from "@/lib/store";
import { Explorer } from "@/components/property/explorer";
import { ListingsSkeleton } from "@/components/site/skeletons";
import { PageHero } from "@/components/site/page-hero";
import { RecentlyViewed } from "@/components/site/recent";

const title = "Residential properties in Noida and beyond";
const description = "Explore residential projects in Noida, Greater Noida, Ghaziabad, Yamuna Expressway and Mohali. Compare by city, developer and property type.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/properties" },
  openGraph: { title, description, url: "/properties", type: "website", images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Investgro — residential properties" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/twitter-image.png"] },
};

export const dynamic = "force-dynamic";
export default async function PropertiesPage() {
  const LISTINGS = await getListings();
  return (
    <>
      <PageHero title="Find your next home" text="Filter by city, developer and type. Save the ones you like." photo="nimbus-express-park-view-2-1" crumb="Properties" />
      <Suspense fallback={<ListingsSkeleton />}>
        <Explorer />
      </Suspense>
      <section className="mx-auto max-w-[1440px] px-5 pb-12 md:px-8 md:pb-20 lg:px-12" aria-labelledby="property-directory">
        <h2 id="property-directory" className="text-2xl font-bold">Browse projects by city</h2>
        <p className="mt-2 text-ink-2">Explore the projects listed in each location.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...new Set(LISTINGS.map((listing) => listing.city))].map((city) => (
            <div key={city} className="rounded-[14px] border border-line bg-white p-5">
              <h3 className="font-bold">{city}</h3>
              <ul className="mt-3 grid gap-2 text-sm text-ink-2">
                {LISTINGS.filter((listing) => listing.city === city).map((listing) => <li key={listing.slug}><Link href={`/properties/${listing.slug}`} className="underline underline-offset-4 hover:text-forest">{listing.name}</Link> <span className="text-muted">— {listing.locality}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <RecentlyViewed />
    </>
  );
}
