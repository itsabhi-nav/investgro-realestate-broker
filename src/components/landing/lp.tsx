"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { ArrowUp, CalendarCheck, Check, IndianRupee, MessageCircle, Phone, X } from "@/components/ui/icons";
import { pic, SITE, type PhotoKey } from "@/lib/data";
import { telHref, track, waForProperty } from "@/lib/contact";
import { cn } from "@/lib/utils";

/* ---------- preview request (the one conversion action on the page) ---------- */
const Ctx = createContext<{ open: (from?: string, kind?: "price" | "visit") => void } | null>(null);
export const usePreview = () => { const c = useContext(Ctx); if (!c) throw new Error("LpProvider missing"); return c; };

const label = "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d6a63]";
const field = "h-12 w-full border border-[#cfccc4] bg-white px-3.5 text-[15px] text-[#0b0b0b] outline-none transition-colors placeholder:text-[#9a968d] focus-visible:border-[#0b0b0b] focus-visible:ring-2 focus-visible:ring-[#0b0b0b]/15 aria-[invalid=true]:border-red-600";

export type LpKind = "price" | "visit";
const COPY = {
  price: { kicker: "Free, no obligation", title: "Get price and floor plans", button: "Get Price & Floor Plans", thanks: "An advisor will call you with the price sheet and floor plans." },
  visit: { kicker: "Free, no obligation", title: "Book a free site visit", button: "Book My Site Visit", thanks: "We will call you to confirm the day and time of your visit." },
} as const;

export function PreviewForm({ property, kind = "price", compact, onDone }: { property: string; kind?: LpKind; compact?: boolean; onDone?: () => void }) {
  const [v, setV] = useState({ name: "", phone: "", purpose: "", date: "", time: "11:00" });
  const [err, setErr] = useState<{ name?: string; phone?: string; date?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof err = {};
    if (v.name.trim().length < 2) er.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(v.phone)) er.phone = "Enter a valid 10 digit mobile number";
    if (kind === "visit" && !v.date) er.date = "Pick a day";
    setErr(er); if (er.name || er.phone || er.date) return;
    setBusy(true);
    const body = { name: v.name.trim(), phone: v.phone, purpose: v.purpose, property, kind, source: location.pathname + location.search, ...(kind === "visit" ? { date: v.date, time: v.time, mode: "Site visit" } : {}) };
    const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    setBusy(false);
    if (!r?.ok) { setErr({ form: "Could not send. Please try again." }); return; }
    track("lead_submit", { kind, property, from: "lp" }); setDone(v.name.trim().split(" ")[0]); onDone?.();
  };
  if (done) return (
    <div role="status" className="grid gap-3 bg-[#0b0b0b] p-6 text-white">
      <span className="grid size-10 place-items-center border border-white/40"><Check className="size-5" /></span>
      <p className="font-cond text-3xl font-medium uppercase leading-none">Thank you, {done}</p>
      <p className="text-[15px] text-white/75">{COPY[kind].thanks}</p>
      <a href={waForProperty(property)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "lp_success" })} className="mt-1 inline-flex h-11 items-center justify-center gap-2 bg-white text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0b0b0b]"><MessageCircle className="size-[18px]" />Get a faster reply on WhatsApp</a>
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className={cn("grid", compact ? "gap-3.5" : "gap-4")}>
      <label><span className={label}>Full name</span><input autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!err.name} className={field} />{err.name && <span role="alert" className="mt-1 block text-[13px] text-red-700">{err.name}</span>}</label>
      <label><span className={label}>Mobile number</span><div className="relative"><span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-[#3a3833]">+91</span><input inputMode="tel" autoComplete="tel-national" maxLength={10} placeholder="10 digit number" value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value.replace(/\D/g, "") })} aria-invalid={!!err.phone} className={cn(field, "pl-12")} /></div>{err.phone && <span role="alert" className="mt-1 block text-[13px] text-red-700">{err.phone}</span>}</label>
      {kind === "visit" ? (
        <div className="grid grid-cols-2 gap-3">
          <label><span className={label}>Preferred day</span><input type="date" min={today} value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} aria-invalid={!!err.date} className={field} />{err.date && <span role="alert" className="mt-1 block text-[13px] text-red-700">{err.date}</span>}</label>
          <label><span className={label}>Time</span><select value={v.time} onChange={(e) => setV({ ...v, time: e.target.value })} className={cn(field, "appearance-none")}>{["10:00", "11:00", "12:00", "14:00", "16:00", "18:00"].map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
      ) : (
        <label><span className={label}>I am looking for</span><select value={v.purpose} onChange={(e) => setV({ ...v, purpose: e.target.value })} className={cn(field, "appearance-none")}><option value="">Select</option><option>Self use</option><option>Investment</option><option>Second home</option><option>Just exploring</option></select></label>
      )}
      {err.form && <p role="alert" className="text-[13px] text-red-700">{err.form}</p>}
      <button type="submit" disabled={busy} className="h-[52px] bg-[#0b0b0b] text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2a2926] disabled:opacity-60">{busy ? "Sending…" : COPY[kind].button}</button>
      <p className="text-[12px] leading-relaxed text-[#6d6a63]">An advisor will call you in working hours. Your details are used only for this request.</p>
    </form>
  );
}

export function LpProvider({ property, children }: { property: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<LpKind>("price");
  const [n, setN] = useState(0);
  const v = useMemo(() => ({ open: (from = "cta", k: LpKind = "price") => { track("lp_cta", { from, kind: k, property }); setKind(k); setN((x) => x + 1); setOpen(true); } }), [property]);
  return (
    <Ctx.Provider value={v}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[700] bg-black/70 backdrop-blur-sm data-[state=closed]:animate-[overlay-out_.25s_forwards] data-[state=open]:animate-[overlay-in_.3s]" />
          <Dialog.Content aria-describedby={undefined} className="fixed inset-x-0 bottom-0 z-[710] max-h-[92dvh] overflow-y-auto bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] outline-none data-[state=closed]:animate-[sheet-out_.3s_forwards] data-[state=open]:animate-[sheet-in_.45s_cubic-bezier(.16,1,.3,1)] md:inset-auto md:left-1/2 md:top-1/2 md:w-[min(92vw,460px)] md:-translate-x-1/2 md:-translate-y-1/2 md:p-9 md:data-[state=closed]:animate-[pop-out_.25s_forwards] md:data-[state=open]:animate-[pop-in_.4s_cubic-bezier(.16,1,.3,1)]">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div><p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a7340]">{COPY[kind].kicker}</p><Dialog.Title className="font-cond text-[2rem] font-medium uppercase leading-none text-[#0b0b0b]">{COPY[kind].title}</Dialog.Title><p className="mt-2 text-[14px] text-[#55524b]">{property}</p></div>
              <Dialog.Close aria-label="Close" className="grid size-10 shrink-0 place-items-center border border-[#cfccc4] text-[#0b0b0b] hover:bg-[#0b0b0b] hover:text-white"><X className="size-5" /></Dialog.Close>
            </div>
            <PreviewForm key={n} property={property} kind={kind} compact />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Ctx.Provider>
  );
}

export function PreviewButton({ children, from, className, variant = "light", kind = "price" }: { children: React.ReactNode; from: string; className?: string; variant?: "light" | "dark" | "line" | "lineDark"; kind?: LpKind }) {
  const { open } = usePreview();
  const v = { light: "bg-white text-[#0b0b0b] hover:bg-[#e8e6e0]", dark: "bg-[#0b0b0b] text-white hover:bg-[#2a2926]", line: "border border-white/60 text-white hover:bg-white hover:text-[#0b0b0b]", lineDark: "border border-[#0b0b0b] text-[#0b0b0b] hover:bg-[#0b0b0b] hover:text-white" }[variant];
  return <button type="button" onClick={() => open(from, kind)} className={cn("inline-flex h-12 items-center justify-center gap-2 px-6 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors", v, className)}>{children}</button>;
}

/* ---------- chrome ---------- */
export function LpNav({ property }: { property: string }) {
  const links = [["#destination", "Destination"], ["#pricing", "Pricing"], ["#location", "Location"], ["#faq", "FAQ"]];
  return (
    <header className="sticky top-0 z-[300] border-b border-white/10 bg-[#0b0b0b]/92 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 px-4 md:h-[68px] md:px-8">
        <Link href="/" title="Visit the main website" className="font-cond text-[1.55rem] font-medium uppercase tracking-[0.2em]">{SITE.name}</Link>
        <nav aria-label="Page sections" className="hidden items-center gap-8 lg:flex">{links.map(([h, t]) => <a key={h} href={h} className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white">{t}</a>)}<Link href="/properties" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75 underline decoration-white/30 underline-offset-[6px] transition-colors hover:text-white">All properties</Link></nav>
        <div className="flex items-center gap-3">
          <a href={telHref} onClick={() => track("call_click", { from: "lp_nav", property })} className="hidden items-center gap-2 text-[13px] font-semibold tracking-wide text-white/90 hover:text-white md:inline-flex"><Phone className="size-[18px]" />{SITE.phone}</a>
          <PreviewButton from="nav" className="h-10 px-4 text-[12px] md:h-11 md:px-5">Get price list</PreviewButton>
        </div>
      </div>
    </header>
  );
}

function goTop() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis && !reduce) window.__lenis.scrollTo(0, { force: true }); else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  setTimeout(() => { if (window.scrollY > 2) window.scrollTo(0, 0); }, 1300);
}
function useScrolled(px: number) {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > px); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, [px]);
  return s;
}

/** Phones: a labelled four-option bar that is always there, and a back-to-top arrow above it. */
export function LpBar({ property }: { property: string }) {
  const { open } = usePreview();
  const showTop = useScrolled(700);
  const item = "flex h-14 flex-col items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em]";
  return (
    <>
      <button type="button" onClick={goTop} aria-label="Back to top" tabIndex={showTop ? 0 : -1} className={cn("fixed bottom-[76px] right-3 z-[245] grid size-11 place-items-center border border-white/30 bg-[#0b0b0b]/92 text-white backdrop-blur transition-[opacity,transform] duration-300 lg:hidden", showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}><ArrowUp className="size-5" /></button>
      <nav aria-label="Enquire" className="pb-safe fixed inset-x-0 bottom-0 z-[250] grid grid-cols-4 border-t border-white/10 bg-[#0b0b0b] text-white lg:hidden">
        <a href={telHref} onClick={() => track("call_click", { from: "lp_bar", property })} className={item}><Phone className="size-5" />Call</a>
        <a href={waForProperty(property)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "lp_bar", property })} className={cn(item, "text-[#25D366]")}><MessageCircle className="size-5" />WhatsApp</a>
        <button type="button" onClick={() => open("bar_visit", "visit")} className={item}><CalendarCheck className="size-5" />Site visit</button>
        <button type="button" onClick={() => open("bar_price", "price")} className={cn(item, "bg-white text-[#0b0b0b]")}><IndianRupee className="size-5" />Get price</button>
      </nav>
    </>
  );
}

/** Desktop: floating options appear after a little scrolling, with back to top. */
export function LpDock({ property }: { property: string }) {
  const { open } = usePreview();
  const scrolled = useScrolled(520);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => { const f = document.querySelector("footer"); if (!f) return; const io = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting)); io.observe(f); return () => io.disconnect(); }, []);
  const show = scrolled && !atEnd;
  const b = "flex h-12 items-center gap-2.5 border border-white/20 bg-[#0b0b0b] px-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_36px_-12px_rgb(0_0_0/0.7)] transition-colors hover:bg-white hover:text-[#0b0b0b]";
  return (
    <div className={cn("fixed bottom-6 right-6 z-[250] hidden flex-col items-end gap-2 transition-[opacity,transform] duration-300 lg:flex", show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0")}>
      <button type="button" onClick={goTop} aria-label="Back to top" className="grid size-12 place-items-center border border-white/20 bg-[#0b0b0b] text-white shadow-[0_14px_36px_-12px_rgb(0_0_0/0.7)] hover:bg-white hover:text-[#0b0b0b]"><ArrowUp className="size-5" /></button>
      <a href={waForProperty(property)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "lp_dock", property })} className={cn(b, "text-[#25D366] hover:text-[#128C4A]")}><MessageCircle className="size-5" />WhatsApp</a>
      <a href={telHref} onClick={() => track("call_click", { from: "lp_dock", property })} className={b}><Phone className="size-5" />Call now</a>
      <button type="button" onClick={() => open("dock_visit", "visit")} className={b}><CalendarCheck className="size-5" />Book site visit</button>
      <button type="button" onClick={() => open("dock_price", "price")} className="flex h-12 items-center gap-2.5 bg-white px-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0b0b0b] shadow-[0_14px_36px_-12px_rgb(0_0_0/0.7)] hover:bg-[#e8e6e0]"><IndianRupee className="size-5" />Get price and plans</button>
    </div>
  );
}

export function LpTrack({ slug, property }: { slug: string; property: string }) {
  const { open } = usePreview();
  useEffect(() => { track("lp_view", { slug }); }, [slug]);
  useEffect(() => {
    let done = false; try { done = sessionStorage.getItem("investgro:lp-popup") === "1"; } catch {}
    if (done) return;
    const fire = () => { if (done) return; done = true; try { sessionStorage.setItem("investgro:lp-popup", "1"); } catch {} open("popup"); };
    const t = setTimeout(fire, 22000);
    const out = (e: MouseEvent) => { if (e.clientY <= 0 && window.scrollY > 400) fire(); };
    document.addEventListener("mouseleave", out);
    return () => { clearTimeout(t); document.removeEventListener("mouseleave", out); };
  }, [open, property]);
  return null;
}

/* ---------- hero ---------- */
export function LpHero({ name, city, locality, builder, keys, label: lab, children }: { name: string; city: string; locality: string; builder: string; keys: PhotoKey[]; label: string; children: React.ReactNode }) {
  const slides = keys.slice(0, 4).map(pic);
  const [i, setI] = useState(0); const [seen, setSeen] = useState([0]);
  useEffect(() => {
    if (slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => { const n = (x + 1) % slides.length; setSeen((s) => (s.includes(n) ? s : [...s, n])); return n; }), 6000);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0b0b] text-white">
      {slides.map((p, k) => (
        <div key={p.src} aria-hidden className={cn("absolute inset-0 -z-20 transition-opacity duration-[1600ms]", k === i ? "opacity-100" : "opacity-0")}>
          {seen.includes(k) && <Image src={p.src} alt="" fill priority={k === 0} sizes="100vw" placeholder="blur" blurDataURL={p.blur} className={cn("object-cover transition-transform duration-[9000ms] ease-linear", k === i ? "scale-[1.06]" : "scale-100")} />}
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.92)_0%,rgb(0_0_0/0.5)_50%,rgb(0_0_0/0.3)_100%)] lg:bg-[linear-gradient(90deg,rgb(0_0_0/0.82),rgb(0_0_0/0.35)_65%,rgb(0_0_0/0.25))]" />
      <div className="mx-auto grid min-h-[min(72svh,520px)] max-w-[1320px] items-end gap-10 px-4 pb-5 pt-10 md:min-h-[calc(100svh-68px)] md:px-8 md:pb-14 md:pt-20 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-20 lg:pb-16">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 md:mb-4 md:text-[12px]">{city}, {locality}{lab ? `, ${lab}` : ""}</p>
          <h1 className="font-cond text-[clamp(3rem,11vw,8.5rem)] font-medium uppercase leading-[0.9] tracking-[-0.005em]">{name}</h1>
          <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-white/80 md:mt-6 md:text-lg">A residence by {builder}, in {locality}.</p>
          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2 lg:hidden">
            <PreviewButton from="hero" className="h-[52px] px-3">Get price &amp; plans</PreviewButton>
            <PreviewButton from="hero_visit" kind="visit" variant="line" className="h-[52px] px-4">Site visit</PreviewButton>
          </div>
        </div>
        <div className="hidden lg:block">{children}</div>
      </div>
    </section>
  );
}
