import type { Metadata } from "next";
import Link from "next/link";
import { getHome, getListings, getSite } from "@/lib/store";
import { Hero } from "@/components/home/hero";
import { SearchCard } from "@/components/home/search-card";
import { FeaturedBento } from "@/components/home/featured-bento";
import { Cities } from "@/components/home/cities";
import { Carousel } from "@/components/home/carousel";
import { Developers } from "@/components/home/developers";
import { WhyUs } from "@/components/home/why-us";
import { Faq } from "@/components/home/faq";
import { CtaBand } from "@/components/home/cta-band";
import { EmiCalculator } from "@/components/property/emi-calculator";
import { PropertyCard } from "@/components/property/property-card";
import { ConsultStrip } from "@/components/site/consult-strip";
import { Reveal, SectionHead } from "@/components/site/reveal";
import { buttonClass } from "@/components/ui/button";
import { siteUrl } from "@/lib/site-url";

const wrap = "mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12";
export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };
export const dynamic = "force-dynamic";
export default async function Home() {
  const [SITE, home, LISTINGS] = await Promise.all([getSite(), getHome(), getListings()]);
  const tel = SITE.phone.replace(/\s/g, "");
  const more = LISTINGS.filter((l) => !l.featured);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: siteUrl("/"), logo: siteUrl("/investgro-logo.webp"), email: SITE.email, telephone: SITE.phone }).replace(/</g, "\\u003c") }} />
      <Hero badge={home.heroBadge} title={home.heroTitle} sub={home.heroSub} />
      <div className={`${wrap} relative z-20 -mt-16 md:-mt-20`}><SearchCard /></div>

      <section className="pb-12 pt-12 md:pb-24 md:pt-20"><div className={wrap}>
        <SectionHead title="Featured residences" text="Well-known communities our advisors know closely." action={<Link href="/properties" className={buttonClass({ variant: "line", size: "sm" })}>View all</Link>} />
        <Reveal><FeaturedBento /></Reveal>
        <Reveal className="mt-6 md:mt-8"><ConsultStrip /></Reveal>
      </div></section>

      <section className="bg-sand py-12 md:py-24"><div className={wrap}>
        <SectionHead title="Explore by city" text="Start with the skyline you want to wake up to." />
        <Reveal><Cities /></Reveal>
      </div></section>

      <section className="py-12 md:py-24"><div className={wrap}>
        <SectionHead title="More projects" text="Established communities across six NCR and North India markets." action={<Link href="/properties" className={buttonClass({ variant: "line", size: "sm" })}>See all</Link>} />
        <div className="hidden md:block"><Carousel items={more} /></div>
        <div className="grid gap-3 md:hidden">{more.slice(0, 4).map((l) => <PropertyCard key={l.slug} l={l} mobileRow />)}<Link href="/properties" className={buttonClass({ variant: "line", className: "w-full" })}>See all {LISTINGS.length} properties</Link></div>
      </div></section>

      <section className="bg-sand py-12 md:py-24"><div className={wrap}>
        <SectionHead title="Browse by developer" text="Established names, one place to compare them." action={<Link href="/properties" className={buttonClass({ variant: "line", size: "sm" })}>All developers</Link>} />
        <Reveal><Developers /></Reveal>
      </div></section>

      <section className="py-12 md:py-24"><div className={wrap}>
        <SectionHead title="Buying a home, handled properly" text="From the first shortlist to the keys, one team stays with you." />
        <WhyUs points={home.whyPoints} />
      </div></section>

      <section className="py-12 md:py-24"><div className={wrap}>
        <div className="dots-bg overflow-hidden rounded-[24px] bg-forest p-5 text-ivory card-shadow-lg sm:p-8 lg:p-14">
          <SectionHead dark title="Plan your loan" text="Move the sliders to see your monthly instalment." />
          <Reveal><EmiCalculator defaultLoan={100} /></Reveal>
        </div>
      </div></section>

      <section className="py-12 md:py-24"><div className={`${wrap} grid items-start gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
        <Reveal className="lg:sticky lg:top-32">
          <span className="gold-rule mb-4" />
          <h2 className="text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]">Questions buyers ask</h2>
          <p className="mt-3 max-w-sm text-[15px] text-ink-2 md:text-base">Can’t find your answer? Our advisors are a call away.</p>
          <a href={`tel:${tel}`} className={buttonClass({ variant: "forest", className: "mt-6" })}>Call {SITE.phone}</a>
        </Reveal>
        <Reveal delay={0.1}><Faq items={home.faqItems} /></Reveal>
      </div></section>

      <CtaBand />
    </>
  );
}
