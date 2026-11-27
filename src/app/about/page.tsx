import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Handshake, ListChecks, Search } from "@/components/ui/icons";
import { pic } from "@/lib/data";
import { IconBadge } from "@/components/ui/icon-badge";
import { Reveal } from "@/components/site/reveal";
import { PageHero } from "@/components/site/page-hero";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = { title: "About", description: "How we help you choose a home with confidence.", alternates: { canonical: "/about" }, openGraph: { url: "/about" } };
const STEPS = [[Search, "Listen", "You tell us the city, budget and the life you want."], [ListChecks, "Shortlist", "We narrow the field to projects that genuinely fit."], [CalendarCheck, "Visit", "We arrange site visits and answer the hard questions."], [Handshake, "Complete", "Loan help, paperwork and registration, with one contact."]] as const;

export default function About() {
  const p = pic("the-arista-luxe-1");
  return (
    <>
      <PageHero title="We help you choose with confidence" photo="nimbus-express-park-view-2-1" crumb="About" />
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-20 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-sand card-shadow-lg lg:aspect-[4/5]"><Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt={p.alt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" /></Reveal>
          <Reveal delay={0.1}>
            <span className="gold-rule mb-4" />
            <p className="max-w-xl text-[clamp(1.35rem,2.2vw,2rem)] font-bold leading-[1.2] tracking-tight">A home is the biggest decision most families make. We make it clearer.</p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-2 md:text-base">We bring together residences from India’s leading developers and give you straight answers about each one, from the neighbourhood to the paperwork.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href="/properties" className={buttonClass({ variant: "forest", size: "lg" })}>Browse properties</Link><Link href="/contact" className={buttonClass({ variant: "line", size: "lg" })}>Talk to us</Link></div>
          </Reveal>
        </div>
      </section>
      <section className="bg-sand py-12 md:py-24"><div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="mb-8 md:mb-12"><span className="gold-rule mb-4" /><h2 className="text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]">How we work</h2></div>
        <ol className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">{STEPS.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 0.07} className="relative rounded-[16px] border border-line bg-white p-5 card-shadow md:p-7">
            <span className="absolute right-5 top-5 text-3xl font-bold text-line">{String(i + 1).padStart(2, "0")}</span>
            <IconBadge icon={Icon} size="lg" />
            <h3 className="mt-5 text-lg font-bold">{t}</h3><p className="mt-2 text-[15px] text-ink-2">{d}</p>
          </Reveal>))}</ol>
      </div></section>
    </>
  );
}
