import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Baby, Building, Car, Dumbbell, Footprints, Gamepad2, MapPin, ShieldCheck, Trees, Waves, Zap, type IconType } from "@/components/ui/icons";
import { mapEmbedSrc, mapOpenHref, pic } from "@/lib/data";
import { getBuilderDetail, getIndexableLandingSlugs, getListing as getStoreListing, getListings, getSeo, getSite } from "@/lib/store";
import { Gallery } from "@/components/property/gallery";
import { SubNav } from "@/components/property/subnav";
import { EnquirySidebar } from "@/components/property/aside";
import { KeyFacts } from "@/components/property/key-facts";
import { OverviewStats } from "@/components/property/overview-stats";
import { FloorPlans } from "@/components/property/floor-plans";
import { Nearby } from "@/components/property/nearby";
import { DetailActions } from "@/components/property/detail-actions";
import { EmiCalculator } from "@/components/property/emi-calculator";
import { DetailBar } from "@/components/property/detail-bar";
import { PropertyCard } from "@/components/property/property-card";
import { Faq } from "@/components/home/faq";
import { IconBadge } from "@/components/ui/icon-badge";
import { ConsultStrip } from "@/components/site/consult-strip";
import { RecentlyViewed, TrackView } from "@/components/site/recent";
import { Reveal } from "@/components/site/reveal";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";
export async function generateStaticParams() { const ls = await getListings(); return ls.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const l = await getStoreListing(slug);
  if (!l) return {};
  const seo = await getSeo(slug);
  const title = seo.title || `${l.name}, ${l.locality}, ${l.city}`;
  const description = seo.description || `${l.name} by ${l.builder} in ${l.locality}, ${l.city}. ${l.blurb}`;
  const url = `/properties/${l.slug}`;
  const photo = pic(l.photos[0]);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [{ url: photo.src, width: photo.w, height: photo.h, alt: photo.alt }] },
    twitter: { card: "summary_large_image", title, description, images: [photo.src] },
  };
}

const AMENITY_ICON: Record<string, IconType> = { Clubhouse: Building, "Swimming pool": Waves, "Fitness centre": Dumbbell, "Landscaped gardens": Trees, "Children’s play area": Baby, "Jogging track": Footprints, "Indoor games": Gamepad2, "Multi-level parking": Car, "24 hour security": ShieldCheck, "Power backup": Zap };
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="mb-5 text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold leading-[1.15] before:mb-3 before:block before:h-[3px] before:w-10 before:bg-bronze-2 before:content-[''] md:mb-7">{children}</h2>;

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const [l, SITE, LISTINGS, landingSlugs] = await Promise.all([getStoreListing((await params).slug), getSite(), getListings(), getIndexableLandingSlugs()]);
  if (!l) notFound();
  const rest = LISTINGS.filter((x) => x.slug !== l.slug).sort((a, b) => Number(b.city === l.city) - Number(a.city === l.city) || Number(b.builder === l.builder) - Number(a.builder === l.builder)).slice(0, 3);
  const sameBuilder = LISTINGS.filter((x) => x.builder === l.builder && x.slug !== l.slug);
  const builderDetail = await getBuilderDetail(l.builder);
  const mapSrc = mapEmbedSrc(l);
  const faq = [
    [`How can I see ${l.name}?`, "Use “Book a visit” on this page. Choose a day and time and we will confirm it with you."],
    ["How do I get the price and floor plans?", "Prices and unit plans come from the developer and change often. Share your number above and we will send the latest."],
    ["What should I verify before booking?", "Ask for the RERA registration number, title documents, approvals and the draft agreement. Our advisors can walk you through them."],
    ["Can you help with the home loan?", "Yes. We can introduce you to banks and help you compare offers. Use the loan calculator on this page to plan your instalment."],
  ] as const;
  const ld = { "@context": "https://schema.org", "@type": "Residence", name: l.name, description: l.blurb, url: siteUrl(`/properties/${l.slug}`), image: siteUrl(pic(l.photos[0]).src), address: { "@type": "PostalAddress", addressLocality: `${l.locality}, ${l.city}`, addressCountry: "IN" } };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", item: siteUrl("/") }, { name: "Properties", item: siteUrl("/properties") }, { name: l.name, item: siteUrl(`/properties/${l.slug}`) }].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })) };
  const wrap = "mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <TrackView slug={l.slug} />

      <section className={cn(wrap, "pt-4 md:pt-10")}>
        <Link href="/properties" className="mb-3 inline-flex h-9 items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-ink md:hidden"><ArrowLeft className="size-4" />All properties</Link>
        <nav aria-label="Breadcrumb" className="mb-4 hidden flex-wrap gap-x-2 text-[13px] text-muted md:flex"><Link className="hover:text-ink hover:underline" href="/">Home</Link><span aria-hidden>/</span><Link className="hover:text-ink hover:underline" href="/properties">Properties</Link><span aria-hidden>/</span><Link className="hover:text-ink hover:underline" href={`/properties?city=${encodeURIComponent(l.city)}`}>{l.city}</Link><span aria-hidden>/</span><span className="text-ink">{l.name}</span></nav>
        <div className="mb-4 flex items-start justify-between gap-3 md:mb-7 md:flex-wrap md:items-end md:gap-x-8 md:gap-y-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2.5 flex flex-wrap gap-2"><span className="rounded-[6px] bg-forest px-2.5 py-1 text-[12px] font-semibold text-ivory">{l.type}</span>{l.featured && <span className="rounded-[6px] bg-bronze-2 px-2.5 py-1 text-[12px] font-bold text-ink">Featured</span>}</div>
            <h1 className="text-[clamp(1.75rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em]">{l.name}</h1>
            <p className="mt-2 hidden items-start gap-2 text-base text-ink-2 md:flex"><MapPin className="mt-0.5 size-[18px] shrink-0 text-bronze" /><span>{l.locality}, {l.city}. By {l.builder}</span></p>
          </div>
          <DetailActions slug={l.slug} name={l.name} />
        </div>
        <p className="-mt-1 mb-4 flex items-start gap-2 text-[15px] text-ink-2 md:hidden"><MapPin className="mt-0.5 size-[18px] shrink-0 text-bronze" /><span>{l.locality}, {l.city}. By {l.builder}</span></p>
        {l.disclaimer && l.slug !== "prestige-sector-150" && <p className="mb-4 rounded-[10px] bg-sand p-4 text-sm leading-relaxed text-ink-2">{l.disclaimer}</p>}
        <KeyFacts l={l} />
        <Gallery keys={l.photos} />
      </section>

      <div className="mt-6 md:mt-8"><SubNav /></div>

      {/* Order on phones: overview, then the lead card and direct contact, then the rest. On desktop the sidebar stays beside everything. */}
      <div className={cn(wrap, "grid gap-10 py-8 md:py-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-x-14 lg:gap-y-16")}>
        <Reveal className="lg:col-start-1 lg:row-start-1">
          <section id="overview" className="scroll-mt-32">
            <H2>About {l.name}</H2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-ink-2 md:text-lg">{l.blurb}</p>
            <OverviewStats l={l} />
            {landingSlugs.includes(l.slug) && <Link href={`/lp/${l.slug}`} className="mt-5 inline-flex font-semibold text-forest underline underline-offset-4">View {l.name} project overview</Link>}
          </section>
        </Reveal>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><EnquirySidebar property={l.name} /></div>

        <div className="grid min-w-0 gap-12 md:gap-16 lg:col-start-1 lg:row-start-2">
          <Reveal><section id="plans" className="scroll-mt-32"><H2>Floor plans and pricing</H2><FloorPlans l={l} /></section></Reveal>
          <Reveal><section id="amenities" className="scroll-mt-32"><H2>{l.disclaimer ? "Proposed amenities" : "Amenities"}</H2>
            <ul className="grid grid-cols-2 overflow-hidden rounded-[16px] border border-line bg-white sm:grid-cols-3 lg:grid-cols-5">{l.amenities.map((a) => { const I = AMENITY_ICON[a] ?? Building; return <li key={a} className="-mb-px -mr-px flex flex-col items-start gap-3 border-b border-r border-line p-4 text-[14px] font-semibold md:p-5"><IconBadge icon={I} size="sm" />{a}</li>; })}</ul></section></Reveal>
          <Reveal><ConsultStrip title={`See ${l.name} in person`} text="Pick a day and we will arrange the visit and answer your questions on site." /></Reveal>
          <Reveal><section id="location" className="scroll-mt-32"><H2>Location and connectivity</H2>
            <div className="overflow-hidden rounded-[16px] bg-sand"><iframe title={`Map of ${l.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapSrc} className="aspect-[4/3] w-full border-0 md:aspect-[16/8]" /></div>
            <div className="mt-4 flex items-center justify-between gap-3"><address className="min-w-0 text-[15px] not-italic md:text-lg">{l.name}, {l.locality}, {l.city}</address><a className={buttonClass({ variant: "line", size: "sm" })} href={mapOpenHref(l)} rel="noopener" target="_blank">Open in Maps</a></div>
            {l.nearby?.length ? <Nearby items={l.nearby} /> : null}</section></Reveal>
          <Reveal><section id="developer" className="scroll-mt-32"><H2>About the developer</H2>
            <div className="flex flex-col gap-5 rounded-[18px] border border-line bg-white p-5 md:flex-row md:items-center md:p-7">
              {builderDetail?.image ? (
                <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-[16px] bg-sand"><Image src={pic(builderDetail.image).src} alt={l.builder} fill sizes="64px" className="object-cover" /></span>
              ) : (
                <span className="grid size-16 shrink-0 place-items-center rounded-[16px] bg-forest text-xl font-bold text-bronze-2">{l.builder.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}</span>
              )}
              <div className="min-w-0 flex-1"><p className="text-lg font-bold">{l.builder}</p><p className="mt-1 text-[15px] leading-relaxed text-ink-2">{l.developerAbout || builderDetail?.description || `${sameBuilder.length ? `${sameBuilder.length + 1} projects by ${l.builder} are listed on ${SITE.name}.` : `${l.name} is the ${l.builder} project listed on ${SITE.name}.`} Ask our advisors about the developer’s track record, delivery history and approvals.`}</p></div>
              <Link href={`/properties?builder=${encodeURIComponent(l.builder)}`} className={buttonClass({ variant: "line", size: "sm", className: "shrink-0 self-start md:self-center" })}>View all projects</Link>
            </div></section></Reveal>
          <Reveal><section id="loan" className="scroll-mt-32"><H2>Loan calculator</H2><div className="rounded-[20px] bg-forest p-5 text-ivory md:p-10"><EmiCalculator defaultLoan={100} /></div></section></Reveal>
          <Reveal><section id="faq" className="scroll-mt-32"><H2>Questions about {l.name}</H2><Faq items={faq} /></section></Reveal>
          <Reveal><ConsultStrip title="Still deciding?" text="Talk to an advisor. We will help you compare options and plan the next step." /></Reveal>
        </div>
      </div>

      {sameBuilder.length > 0 && (
        <section className="border-t border-line py-10 md:py-16"><div className={wrap}>
          <h2 className="mb-6 text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold md:mb-8">More from {l.builder}</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">{sameBuilder.map((x) => <PropertyCard key={x.slug} l={x} mobileRow />)}</div>
        </div></section>
      )}
      <section className="bg-sand py-10 md:py-16"><div className={wrap}>
        <div className="mb-6 flex items-end justify-between gap-3 md:mb-8"><h2 className="text-[clamp(1.3rem,1.9vw,1.7rem)] font-bold">You may also like</h2><Link href="/properties" className={buttonClass({ variant: "line", size: "sm" })}>All properties</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">{rest.map((x) => <PropertyCard key={x.slug} l={x} mobileRow />)}</div>
      </div></section>
      <RecentlyViewed exclude={l.slug} />
      <DetailBar property={l.name} />
    </>
  );
}
