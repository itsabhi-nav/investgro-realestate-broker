import Link from "next/link";
import { CITIES, SITE } from "@/lib/data";
import { Logo } from "./logo";

const col = "grid content-start gap-0.5 text-[15px] [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center [&_a]:text-ivory/90 [&_a:hover]:text-bronze-2";
const legal = [["/privacy-policy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/cookies", "Cookie Policy"]] as const;

export function Footer() {
  const tel = SITE.phone.replace(/\s/g, "");
  return (
    <footer className="bg-ink pb-20 text-ivory md:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:gap-12 md:py-14 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo className="text-ivory [&_svg]:text-forest-2 [&_span]:text-2xl" />
            <p className="mt-4 max-w-xs text-[15px] text-ivory/65">Residences from India’s leading developers, in the cities where people most want to live.</p>
          </div>
          <div><h2 className="mb-2 text-[13px] font-semibold text-ivory/55">Explore</h2><nav className={col}><Link href="/">Home</Link><Link href="/properties">Properties</Link><Link href="/compare">Compare</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></div>
          <div><h2 className="mb-2 text-[13px] font-semibold text-ivory/55">Cities</h2><nav className={col}>{CITIES.map((c) => <Link key={c.name} href={`/properties?city=${encodeURIComponent(c.name)}`}>{c.name}</Link>)}</nav></div>
          <div className="col-span-2 lg:col-span-1"><h2 className="mb-2 text-[13px] font-semibold text-ivory/55">Contact</h2><div className={col}><a href={`tel:${tel}`}>{SITE.phone}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a><a href={`https://wa.me/${SITE.whatsapp}`} rel="noopener">WhatsApp</a><Link href="/contact#visit">Book a site visit</Link></div></div>
        </div>
        <div className="flex flex-col items-center gap-3 border-t border-white/10 py-5 text-center text-[13px] text-ivory/60 md:flex-row md:justify-between md:text-left">
          <p>© {new Date().getFullYear()} Investgro Realty. All rights reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 md:gap-x-0">
            {legal.map(([h, t], i) => <li key={h} className="flex items-center">{i > 0 && <span aria-hidden className="mx-2.5 hidden h-3 w-px bg-white/25 md:block" />}<Link href={h} className="inline-flex min-h-8 items-center hover:text-ivory">{t}</Link></li>)}
          </ul>
          <p>Designed and developed by <span className="font-semibold text-ivory/85">CodeWizard</span></p>
        </div>
      </div>
    </footer>
  );
}
