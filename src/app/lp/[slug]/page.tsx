import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "@/components/ui/icons";
import { fmtPrice, mapEmbedSrc, mapOpenHref, pic } from "@/lib/data";
import { getBuilderDetail, getLandingFor, getListings, getSite } from "@/lib/store";
import { telHrefFor } from "@/lib/contact";
import { Gallery } from "@/components/property/gallery";
import { Nearby } from "@/components/property/nearby";
import { LpBar, LpDock, LpHero, LpNav, LpProvider, LpTrack, PreviewButton, PreviewForm } from "@/components/landing/lp";
import { Logo } from "@/components/site/logo";

export const dynamic = "force-dynamic";
export async function generateStaticParams() { const ls = await getListings(); return ls.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = await getLandingFor((await params).slug);
  if (!d) return {};
  const title = `${d.l.name}, ${d.l.city}. Request a private preview`;
  const photo = pic(d.l.photos[0]);
  return {
    title,
    description: d.c.sub,
    robots: d.override.indexable ? { index: true, follow: true } : { index: false, follow: false },
    ...(d.override.indexable ? { alternates: { canonical: `/lp/${d.l.slug}` } } : {}),
    openGraph: { title, description: d.c.sub, url: `/lp/${d.l.slug}`, type: "website", images: [{ url: photo.src, width: photo.w, height: photo.h, alt: photo.alt }] },
    twitter: { card: "summary_large_image", title, description: d.c.sub, images: [photo.src] },
  };
}

const wrap = "mx-auto max-w-[1320px] px-4 md:px-8";
const kicker = "mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] md:text-[12px]";
const h2 = "font-cond text-[clamp(2.3rem,5.4vw,4.6rem)] font-medium uppercase leading-[0.95]";

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const [d, SITE] = await Promise.all([getLandingFor((await params).slug), getSite()]);
  if (!d || !d.override.enabled) notFound();
  const telHref = telHrefFor(SITE);
  const { l, c } = d;
  const builderDetail = await getBuilderDetail(l.builder);
  const isPrestige150 = l.slug === "prestige-sector-150";
  const photo = (i: number) => pic(l.photos[Math.min(i, l.photos.length - 1)]);
  const [p2, p3, p4] = [photo(1), photo(2), photo(3)];
  const stats: [string, string][] = [
    ...(isPrestige150 ? [["Sector 150", "Location"] as [string, string], ["Noida", "City"] as [string, string], ["Prestige Group", "Developer"] as [string, string], ["On request", "Price & plans"] as [string, string]] : [[String(l.amenities.length), l.disclaimer ? "Proposed amenities" : "Amenities"] as [string, string], [l.type, "Property type"] as [string, string], [l.city, "City"] as [string, string], [l.builder, "Developer"] as [string, string], [l.possession ?? "On request", "Possession"] as [string, string]]),
    ...(l.units ? [[String(l.units), "Units"] as [string, string]] : []), ...(l.towers ? [[String(l.towers), "Towers"] as [string, string]] : []), ...(l.floors ? [[String(l.floors), "Floors"] as [string, string]] : []), ...(l.acres ? [[String(l.acres), "Acres"] as [string, string]] : []),
  ].slice(0, 5) as [string, string][];
  const priceText = l.price == null ? "On request" : l.priceMax ? `${fmtPrice(l.price)} to ${fmtPrice(l.priceMax)}` : fmtPrice(l.price);
  const checklist = ["Price and payment plan", "Floor plans and sizes", "Developer background", "Location and connectivity", "RERA and approvals", "Home loan options"];

  return (
    <LpProvider property={l.name}>
      <div className="-mb-16 md:mb-0">
      <LpTrack slug={c.slug} property={l.name} />
      <LpNav property={l.name} />

      {/* HERO */}
      <LpHero name={l.name} city={l.city} locality={l.locality} builder={l.builder} keys={isPrestige150 ? l.photos.filter((key) => (typeof key === "string" ? key !== "prestige-sector-150-2" : true)) : l.photos} label={d.override.badge || (l.featured ? "Featured residence" : l.type)} headline={d.override.headline} ctaLabel={d.override.ctaLabel}>
        <div className="border border-white/15 bg-black/55 p-7 backdrop-blur-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">Free, no obligation</p>
          <h2 className="mt-2 font-cond text-[1.9rem] font-medium uppercase leading-none">{c.formTitle}</h2>{d.override.formText ? <p className="mt-2 text-[13px] text-white/70">{d.override.formText}</p> : null}
          <div className="mt-5 bg-white p-5 text-[#0b0b0b]"><PreviewForm property={l.name} compact /></div>
        </div>
      </LpHero>
      {l.disclaimer && !isPrestige150 && <p className="bg-[#f4f3ef] px-5 py-4 text-center text-sm leading-relaxed text-[#3a3833]">{l.disclaimer}</p>}

      {/* STATS */}
      <section aria-label="At a glance" className="border-b border-white/10 bg-[#0b0b0b] text-white">
        <dl className={`${wrap} grid grid-cols-2 ${isPrestige150 ? "md:grid-cols-4" : "md:grid-cols-5"}`}>
          {stats.map(([v, k], i) => (
            <div key={k} className={`px-1 py-6 md:px-6 md:py-9 ${i === stats.length - 1 && stats.length % 2 === 1 ? "col-span-2 md:col-span-1" : ""} ${i > 0 ? "md:border-l md:border-white/12" : ""} ${i % 2 === 1 ? "border-l border-white/12 pl-5 md:pl-6" : ""} ${i > 1 ? "border-t border-white/12 md:border-t-0" : ""}`}>
              <dd className="font-cond text-[clamp(1.7rem,3.4vw,2.9rem)] font-medium uppercase leading-none">{v}</dd>
              <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">{k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* DESTINATION */}
      <section id="destination" className="scroll-mt-20 bg-white py-14 text-[#0b0b0b] md:py-28"><div className={`${wrap} grid items-center gap-9 lg:grid-cols-[1.05fr_1fr] lg:gap-20`}>
        <div>
          <p className={`${kicker} text-[#8a7340]`}>{isPrestige150 ? "Discover the project" : "More than a home. A destination."}</p>
          <h2 className={h2}>{isPrestige150 ? "A new address in Sector 150, Noida." : `A new address in ${l.locality}.`}</h2>
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-[#3a3833] md:text-[18px]">{c.sub}</p>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-[#3a3833]">{isPrestige150 ? "Speak with our team for the latest information on pricing, floor plans, availability and approvals." : "Prices, plans and approvals are shared directly by our advisors, so you see the whole picture before you decide."}</p>
          {d.override.highlights?.length ? (
            <ul className="mt-7 grid gap-3">{d.override.highlights.map((h) => <li key={h.title} className="border-l-2 border-[#8a7340] pl-3"><p className="font-semibold">{h.title}</p><p className="text-[14px] text-[#55524b]">{h.text}</p></li>)}</ul>
          ) : (
            <ul className="mt-7 flex flex-wrap gap-2">{["Location", "Developer", "Lifestyle"].map((t) => <li key={t} className="border border-[#0b0b0b] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]">{t}</li>)}</ul>
          )}
          <PreviewButton from="destination" variant="dark" className="mt-8 w-full sm:w-auto">{c.ctaLabel}</PreviewButton>
        </div>
        <div className={`relative w-full overflow-hidden bg-[#e8e6e0] ${isPrestige150 ? "aspect-square" : "aspect-[4/5] lg:aspect-[4/4.6]"}`}><Image src={p2.src} alt={p2.alt} fill sizes="(min-width:1024px) 45vw, 100vw" placeholder="blur" blurDataURL={p2.blur} className={isPrestige150 ? "object-contain" : "object-cover"} /></div>
      </div></section>

      {/* GALLERY */}
      {!isPrestige150 && <section aria-label="Gallery" className="bg-[#0b0b0b] py-14 text-white md:py-28"><div className={wrap}>
        <p className={`${kicker} text-white/60`}>The project</p>
        <h2 className={`${h2} mb-4`}>Explore {l.name}</h2>
        {isPrestige150 && <p className="mb-6 text-sm text-white/65">Illustrative images</p>}
        <Gallery keys={l.photos} plain />
      </div></section>}

      {/* Mobile enquiry form, right after the visitor has seen the project */}
      <section aria-label="Get price and floor plans" className="bg-[#f4f3ef] py-10 text-[#0b0b0b] lg:hidden"><div className={wrap}>
        <p className={`${kicker} text-[#8a7340]`}>Free, no obligation</p>
        <h2 className="font-cond text-[2.4rem] font-medium uppercase leading-[0.95]">Like what you see?</h2>
        <p className="mb-6 mt-3 text-[15px] text-[#3a3833]">Get the price sheet and floor plans for {l.name}.</p>
        <div className="bg-white p-5"><PreviewForm property={l.name} compact /></div>
      </div></section>

      {/* AMENITIES */}
      <section className="bg-[#f4f3ef] py-14 text-[#0b0b0b] md:py-28"><div className={`${wrap} grid gap-9 ${isPrestige150 ? "max-w-[900px]" : "lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"}`}>
        {!isPrestige150 && <div className="relative hidden aspect-[4/5] overflow-hidden bg-[#e8e6e0] lg:block"><Image src={p3.src} alt={p3.alt} fill sizes="40vw" placeholder="blur" blurDataURL={p3.blur} className="object-cover" /></div>}
        <div>
          <p className={`${kicker} text-[#8a7340]`}>Life on site</p>
          <h2 className={h2}>{l.disclaimer ? "Proposed amenities" : "Comfort beyond the front door"}</h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-[#3a3833]">{l.disclaimer ? "Facilities are indicative and subject to confirmation." : "Everyday amenities designed for the way families actually live."}</p>
          <ol className="mt-8 grid grid-cols-2 gap-x-4 border-t border-[#0b0b0b] min-[400px]:gap-x-6 sm:gap-x-10">{l.amenities.map((a, i) => <li key={a} className="flex items-baseline gap-2.5 border-b border-[#cfccc4] py-3 text-[14px] font-medium leading-snug sm:gap-4 sm:py-3.5 sm:text-[16px]"><span className="shrink-0 font-cond text-[1rem] text-[#8a7340] sm:text-[1.1rem]">{String(i + 1).padStart(2, "0")}</span><span className="min-w-0">{a}</span></li>)}</ol>
        </div>
      </div></section>

      {/* PRICING */}
      <section id="pricing" className="scroll-mt-20 bg-white py-14 text-[#0b0b0b] md:py-28"><div className={wrap}>
        <p className={`${kicker} text-[#8a7340]`}>Pricing</p>
        <h2 className={`${h2} max-w-3xl`}>Pricing and floor plans</h2>
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          <div className="bg-[#0b0b0b] p-7 text-white md:p-10"><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">Starting from</p><p className="mt-3 font-cond text-[clamp(2.4rem,5vw,4rem)] font-medium uppercase leading-none">{priceText}</p><p className="mt-4 text-[14px] text-white/65">{l.price == null ? "The current price sheet is shared by the developer on request." : "Final pricing depends on the unit. Request the price sheet."}</p></div>
          <div className="border border-[#0b0b0b] p-7 md:p-10"><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6d6a63]">Floor plans</p><p className="mt-3 font-cond text-[clamp(2.4rem,5vw,4rem)] font-medium uppercase leading-none">{l.floorPlans?.length ? `${l.floorPlans.length} configurations` : "On request"}</p><p className="mt-4 text-[14px] text-[#55524b]">Unit sizes and layouts are shared along with the price sheet.</p></div>
        </div>
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#0b0b0b] pt-6 sm:flex-row sm:items-center"><p className="max-w-md text-[15px] text-[#3a3833]">Get the latest price sheet and floor plans. An advisor will walk you through them.</p><PreviewButton from="pricing" variant="dark" className="w-full sm:w-auto">{c.ctaLabel}</PreviewButton></div>
      </div></section>

      {/* LOCATION */}
      <section id="location" className="scroll-mt-20 bg-[#0b0b0b] py-14 text-white md:py-28"><div className={`${wrap} grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div>
          <p className={`${kicker} text-white/60`}>Location</p>
          <h2 className={h2}>Right where the city happens.</h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/75">{isPrestige150 ? "Explore Sector 150, Noida, near the Noida–Greater Noida Expressway. Contact our team for the exact project location and current connectivity details." : `${l.name} sits in ${l.locality}, ${l.city}. Ask our advisor for the full list of schools, hospitals, offices and transit nearby.`}</p>
          <p className="mt-4 font-cond text-2xl font-medium uppercase tracking-wide">{l.locality}, {l.city}</p>
          {l.nearby?.length ? <div className="mt-6 text-[#141310]"><Nearby items={l.nearby} /></div> : null}
          <PreviewButton from="location" variant="line" className="mt-8 w-full sm:w-auto">Get connectivity details</PreviewButton>
        </div>
        <div>
          <div className="overflow-hidden bg-white"><iframe title={`Map of ${l.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapEmbedSrc(l)} className="block aspect-[4/3] w-full border-0 sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px]" /></div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="min-w-0 text-[15px] text-white/85">{l.name}, {l.locality}, {l.city}</p><a href={mapOpenHref(l)} target="_blank" rel="noopener" className="inline-flex h-11 items-center border border-white/50 px-5 text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-[#0b0b0b]">Open in Maps</a></div>
        </div>
      </div></section>

      {/* DEVELOPER */}
      <section className="bg-white py-14 text-[#0b0b0b] md:py-28"><div className={`${wrap} grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
        <div><p className={`${kicker} text-[#8a7340]`}>Because who builds it matters</p><p className="font-cond text-[clamp(3.4rem,10vw,8rem)] font-medium uppercase leading-[0.9]">By {l.builder}</p></div>
        <div className="border-t border-[#0b0b0b] pt-6">
          <p className="text-[16px] leading-relaxed text-[#3a3833] md:text-[18px]">{l.developerAbout || builderDetail?.description || `${l.name} is a ${l.builder} project. Our advisors will walk you through the developer’s track record, delivery history and approvals, so you can decide with confidence.`}</p>
          <Link href={`/properties?builder=${encodeURIComponent(l.builder)}`} className="mt-6 inline-flex h-11 items-center border border-[#0b0b0b] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-[#0b0b0b] hover:text-white">More from {l.builder}</Link>
        </div>
      </div></section>

      {/* CONTEXT BEFORE COMMITMENT */}
      <section className="bg-[#0b0b0b] py-14 text-white md:py-28"><div className={`${wrap} grid gap-9 lg:grid-cols-[1fr_1fr] lg:gap-20`}>
        <div><p className={`${kicker} text-white/60`}>Advisory</p><h2 className={h2}>Real estate deserves context before commitment.</h2><p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/75">Before you decide, an advisor will walk you through everything that matters, free and without obligation.</p></div>
        {d.override.why?.length ? (
          <ul className="grid content-start border-t border-white/25 sm:grid-cols-2 sm:gap-x-8">{d.override.why.map((w) => <li key={w.title} className="flex items-start gap-3 border-b border-white/12 py-4 text-[15px] leading-snug"><span className="mt-0.5 grid size-6 shrink-0 place-items-center border border-white/50"><Check className="size-3.5" /></span><span className="min-w-0"><strong className="block">{w.title}</strong><span className="text-white/75">{w.text}</span></span></li>)}</ul>
        ) : (
          <ul className="mt-2 grid content-start border-t border-white/25 sm:mt-0 sm:grid-cols-2 sm:gap-x-8">{checklist.map((t) => <li key={t} className="flex items-center gap-3.5 border-b border-white/12 py-4 text-[15px] leading-snug"><span className="grid size-6 shrink-0 place-items-center border border-white/50"><Check className="size-3.5" /></span><span className="min-w-0">{t}</span></li>)}</ul>
        )}
      </div></section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-[#f4f3ef] py-14 text-[#0b0b0b] md:py-28"><div className={`${wrap} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div><p className={`${kicker} text-[#8a7340]`}>FAQ</p><h2 className={h2}>Frequently asked questions</h2></div>
        <div className="border-t border-[#0b0b0b]">{c.faq.map(([q, a]) => (
          <details key={q} className="group border-b border-[#cfccc4]">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-[17px] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">{q}<span aria-hidden className="grid size-8 shrink-0 place-items-center border border-[#0b0b0b] text-lg transition-transform group-open:rotate-45">+</span></summary>
            <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-[#3a3833]">{a}</p>
          </details>))}</div>
      </div></section>

      {/* FINAL: the full form, with direct contact beside it */}
      <section id="enquire" className="scroll-mt-20 bg-[#0b0b0b] py-14 text-white md:py-28"><div className={`${wrap} grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20`}>
        <div>
          <p className={`${kicker} text-white/60`}>Take the next step</p>
          <h2 className={`${h2} max-w-xl`}>Ready to see {l.name}?</h2>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-white/75">Leave your details and an advisor will call you with the price sheet, floor plans and a time to visit. Free, and no obligation.</p>
          <ul className="mt-6 grid gap-2.5 text-[15px] text-white/85">{(d.override.steps?.length ? d.override.steps.map((s) => `${s.title}${s.text ? ` — ${s.text}` : ""}`) : ["Price sheet and floor plans, explained", "A site visit at a time that suits you", "Honest advice, no pressure"]).map((x) => <li key={x} className="flex items-center gap-3"><Check className="size-4 text-white" />{x}</li>)}</ul>
          <div className="mt-8 hidden border-t border-white/20 pt-6 lg:block"><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">Prefer to talk?</p><a href={telHref} className="mt-2 inline-flex items-center gap-3 font-cond text-4xl font-medium tracking-wide"><Phone className="size-7" />{SITE.phone}</a></div>
        </div>
        <div className="bg-white p-6 text-[#0b0b0b] md:p-9">
          <h3 className="mb-2 font-cond text-[1.9rem] font-medium uppercase leading-none">{c.formTitle}</h3>{d.override.formText ? <p className="mb-4 text-[13px] text-[#55524b]">{d.override.formText}</p> : null}
          <PreviewForm property={l.name} />
          <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[#cfccc4] pt-5">
            <a href={telHref} className="inline-flex h-11 items-center justify-center gap-2 border border-[#0b0b0b] text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[#0b0b0b] hover:text-white"><Phone className="size-[18px]" />Call now</a>
            <PreviewButton from="final_visit" kind="visit" variant="lineDark" className="h-11 text-[12px] tracking-[0.12em]">Book a visit</PreviewButton>
          </div>
          {d.override.trust?.length ? <p className="mt-4 text-center text-[12px] text-[#6d6a63]">{d.override.trust.join("  ·  ")}</p> : null}
        </div>
      </div></section>

      <footer className="bg-[#0b0b0b] px-4 pb-28 pt-2 text-white lg:pb-10">
        <div className="mx-auto max-w-[1320px] md:px-4">
          <div className="flex flex-col gap-4 border-t border-white/12 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div><Logo /><p className="mt-1 text-[14px] text-white/65">Looking for something else? Browse every project.</p></div>
            <div className="flex flex-col gap-2 sm:flex-row"><Link href="/properties" className="inline-flex h-11 items-center justify-center bg-white px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0b0b0b] hover:bg-[#e8e6e0]">Explore all properties</Link><Link href="/" className="inline-flex h-11 items-center justify-center border border-white/50 px-6 text-[12px] font-semibold uppercase tracking-[0.14em] hover:bg-white hover:text-[#0b0b0b]">Visit {SITE.name}</Link></div>
          </div>
          <div className="grid gap-4 border-t border-white/12 pt-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-3xl text-[12px] leading-relaxed text-white/55">Prices, images and details are indicative and not an offer. Please verify RERA registration and approvals with the developer before booking. Project and developer names belong to their owners.</p>
            <p className="text-[12px] text-white/55"><Link className="underline underline-offset-2 hover:text-white" href="/privacy-policy">Privacy</Link>, <Link className="underline underline-offset-2 hover:text-white" href="/terms">Terms</Link>. © {new Date().getFullYear()} Investgro Realty. All rights reserved.</p>
          </div>
        </div>
      </footer>
      </div>
      <LpBar property={l.name} />
      <LpDock property={l.name} />
    </LpProvider>
  );
}
