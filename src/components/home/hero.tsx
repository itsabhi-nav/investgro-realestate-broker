"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MessageCircle, PhoneCall } from "@/components/ui/icons";
import { pic, type PhotoKey } from "@/lib/data";
import { track, waLinkFor } from "@/lib/contact";
import { useSite } from "@/components/site/site-data";
import { HOME_DEFAULT } from "@/lib/defaults";
import { buttonClass } from "@/components/ui/button";
import { EnquiryForm } from "@/components/property/enquiry-form";
import { LeadButton } from "@/components/site/lead-button";
import { TrustRow } from "@/components/site/trust-row";
import { cn } from "@/lib/utils";

const SLIDES: { k: PhotoKey; label: string }[] = [
  { k: "the-arista-luxe-1", label: "Noida" },
  { k: "nimbus-express-park-view-2-1", label: "Greater Noida West" },
  { k: "eldeco-7-peaks-residences-1", label: "Greater Noida" },
  { k: "apex-quebec-1", label: "Ghaziabad" },
  { k: "ace-verde-1", label: "Yamuna Expressway" },
  { k: "horizon-belmond-1", label: "Mohali" },
];
const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ badge = HOME_DEFAULT.heroBadge, title = HOME_DEFAULT.heroTitle, sub = HOME_DEFAULT.heroSub }: { badge?: string; title?: string; sub?: string } = {}) {
  const site = useSite();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  // Only the first photo loads up front; the next one is fetched a moment later. Keeps slow connections fast.
  useEffect(() => { const t = setTimeout(() => setSeen((s) => [...new Set([...s, idx, (idx + 1) % SLIDES.length])]), idx === 0 ? 2500 : 400); return () => clearTimeout(t); }, [idx]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  useEffect(() => { if (reduce) return; const t = setTimeout(() => setIdx((i) => (i + 1) % SLIDES.length), 6500); return () => clearTimeout(t); }, [idx, reduce]);
  return (
    <section ref={ref} aria-label="Introduction" className="relative isolate flex min-h-[500px] items-end overflow-hidden bg-ink pb-24 text-white md:min-h-[88svh] md:items-center md:pb-36">
      <motion.div style={{ y: bgY }} className="absolute inset-x-0 -top-[6%] -z-20 h-[112%]">
        {SLIDES.map((x, i) => {
          const p = pic(x.k), on = i === idx;
          return (
            <motion.div key={x.k} aria-hidden className="absolute inset-0" initial={false}
              animate={{ opacity: on ? 1 : 0, scale: on || reduce ? 1 : 1.1, transition: { opacity: { duration: 1.4 }, scale: on ? { duration: 9, ease: "linear" } : { duration: 0, delay: 1.5 } } }}>
              {seen.includes(i) && <Image src={p.src} alt="" fill sizes="100vw" priority={i === 0} placeholder="blur" blurDataURL={p.blur} className="object-cover" />}
            </motion.div>
          );
        })}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(7_20_17/0.7),transparent_30%),linear-gradient(90deg,rgb(7_20_17/0.85)_0%,rgb(7_20_17/0.5)_55%,rgb(7_20_17/0.2)_100%),linear-gradient(to_top,rgb(7_20_17/0.8),transparent_55%)]" />

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 pt-24 md:px-8 md:pt-32 lg:grid-cols-[1fr_380px] lg:gap-16 lg:px-12">
        <div>
          <span style={{ animationDelay: ".1s" }} className="animate-rise mb-4 hidden items-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur-md sm:inline-flex"><span className="size-1.5 rounded-full bg-bronze-2" />{badge}</span>
          <h1 style={{ animationDelay: "0.2s" }} className="animate-rise max-w-[16ch] text-[clamp(2rem,5.2vw,4.6rem)] font-bold leading-[1.05] tracking-[-0.035em]">{title}</h1>
          <p style={{ animationDelay: "0.4s" }} className="animate-rise mt-3 max-w-md text-[15px] text-white/85 md:mt-5 md:text-lg">{sub}</p>
          <div style={{ animationDelay: "0.55s" }} className="animate-rise mt-5 flex flex-wrap gap-2.5 md:mt-7 md:gap-3">
            <LeadButton kind="callback" variant="bronze" size="lg" className="h-12 px-5 md:h-14 md:px-9"><PhoneCall />Get a call back</LeadButton>
            <a href={waLinkFor(site)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "hero" })} className={buttonClass({ variant: "glass", size: "lg", className: "h-12 px-5 md:h-14 md:px-9" })}><MessageCircle />WhatsApp</a>
            <Link href="/properties" className={buttonClass({ variant: "glass", size: "lg", className: "hidden border-transparent bg-transparent underline underline-offset-4 hover:bg-transparent hover:text-bronze-2 sm:inline-flex" })}>Browse properties</Link>
          </div>
          <div className="mt-8 hidden gap-1.5 lg:flex" role="group" aria-label="Hero photographs">
            {SLIDES.map((x, i) => (
              <button key={x.k} type="button" onClick={() => setIdx(i)} aria-label={`Show ${x.label}`} aria-current={i === idx} className="group grid h-6 w-14 place-items-center">
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/30">
                  {i === idx && !reduce ? <span key={idx} className="absolute inset-0 origin-left animate-progress bg-white" /> : <span className={cn("absolute inset-0 bg-white", i === idx ? "opacity-100" : "opacity-0 group-hover:opacity-60")} />}
                </span>
              </button>
            ))}
            <span className="ml-3 self-center text-[13px] text-white/75">{SLIDES[idx].label}</span>
          </div>
        </div>

        <div style={{ animationDelay: ".7s" }} className="animate-rise hidden rounded-[18px] bg-white p-6 text-ink card-shadow-lg lg:block">
          <p className="text-xl font-bold tracking-tight">Get a free call back</p>
          <p className="mb-4 mt-1 text-sm text-ink-2">Share your number. An advisor will help you shortlist.</p>
          <EnquiryForm kind="callback" />
          <TrustRow className="mt-4" />
        </div>
      </div>
    </section>
  );
}
