import Image from "next/image";
import { Phone, MessageCircle } from "@/components/ui/icons";
import { pic } from "@/lib/data";
import { getHome, getSite } from "@/lib/store";
import { EnquiryForm } from "@/components/property/enquiry-form";
import { Reveal } from "@/components/site/reveal";
import { buttonClass } from "@/components/ui/button";

export async function CtaBand() {
  const [SITE, home] = await Promise.all([getSite(), getHome()]);
  const p = pic("apex-quebec-1");
  return (
    <section id="visit" className="py-12 md:py-24"><div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
      <div className="relative isolate overflow-hidden rounded-[24px] bg-ink text-white card-shadow-lg">
      <Image src={p.src} alt="" fill sizes="(min-width:1024px) 1300px, 100vw" placeholder="blur" blurDataURL={p.blur} className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_20_17/0.92),rgb(7_20_17/0.72))]" />
      <div className="grid items-center gap-7 p-5 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-14">
        <Reveal>
          <span className="gold-rule mb-4" />
          <h2 className="max-w-[16ch] text-[clamp(1.7rem,3.4vw,3rem)] font-bold leading-[1.1]">{home.ctaTitle}</h2>
          <p className="mt-4 max-w-md text-[15px] text-white/80 md:text-base">{home.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className={buttonClass({ variant: "glass" })}><Phone />{SITE.phone}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} rel="noopener" className={buttonClass({ variant: "glass" })}><MessageCircle />WhatsApp</a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[18px] bg-white p-5 text-ink card-shadow-lg md:p-8"><EnquiryForm /></Reveal>
      </div>
      </div>
    </div></section>
  );
}
