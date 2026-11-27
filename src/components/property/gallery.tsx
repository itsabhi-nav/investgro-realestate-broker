"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Expand, X } from "@/components/ui/icons";
import { pic, type PhotoKey } from "@/lib/data";
import { cn } from "@/lib/utils";

type P = ReturnType<typeof pic>;

/** Centre a thumbnail inside its own strip. Never scrolls the page itself. */
function centreThumb(id: string) {
  const el = document.getElementById(id); const box = el?.parentElement;
  if (!el || !box) return;
  box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
}


/**
 * Shows any photo properly, whatever its size or shape.
 * If the photo's shape is close to the frame it fills it; if not (tall, very wide, tiny),
 * the whole photo is shown uncropped over a soft blurred copy of itself.
 */
function FitImage({ p, priority, sizes, onLoaded }: { p: P; priority?: boolean; sizes: string; onLoaded?: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [contain, setContain] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const check = () => setContain(Math.abs(Math.log((p.w / p.h) / (el.clientWidth / Math.max(1, el.clientHeight)))) > 0.3);
    check(); const ro = new ResizeObserver(check); ro.observe(el); return () => ro.disconnect();
  }, [p.w, p.h]);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-sand">
      {contain && <Image src={p.src} alt="" aria-hidden fill sizes="25vw" className="scale-125 object-cover opacity-70 blur-2xl" />}
      <Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt={p.alt} fill priority={priority} sizes={sizes} onLoad={onLoaded} className={contain ? "object-contain" : "object-cover"} />
    </div>
  );
}

function Lightbox({ photos, start, onClose }: { photos: P[]; start: number; onClose: () => void }) {
  const [ref, api] = useEmblaCarousel({ startIndex: start, loop: photos.length > 2 });
  const [cur, setCur] = useState(start);
  useEffect(() => { if (!api) return; const f = () => setCur(api.selectedScrollSnap()); api.on("select", f); return () => { api.off("select", f); }; }, [api]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") api?.scrollNext(); if (e.key === "ArrowLeft") api?.scrollPrev(); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [api]);
  useEffect(() => { centreThumb(`thumb-${cur}`); }, [cur]);
  const n = photos.length;
  return (
    <Dialog.Root open onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[800] bg-ink" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[810] grid grid-rows-[auto_minmax(0,1fr)_auto] text-ivory outline-none">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <Dialog.Title className="text-sm font-semibold tabular-nums">{cur + 1} / {n}</Dialog.Title>
            <Dialog.Close aria-label="Close gallery" className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white hover:text-ink"><X className="size-5" /></Dialog.Close>
          </div>
          <div className="relative min-h-0">
            <div ref={ref} className="h-full overflow-hidden">
              <div className="flex h-full">
                {photos.map((p, i) => (
                  <div key={`${p.src}-${i}`} className="relative h-full min-w-0 shrink-0 grow-0 basis-full"><Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt={p.alt} fill sizes="100vw" priority={i === start} className="object-contain" /></div>
                ))}
              </div>
            </div>
            {n > 1 && <>
              <button type="button" aria-label="Previous photo" onClick={() => api?.scrollPrev()} className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white hover:text-ink md:grid"><ArrowLeft className="size-5" /></button>
              <button type="button" aria-label="Next photo" onClick={() => api?.scrollNext()} className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white hover:text-ink md:grid"><ArrowRight className="size-5" /></button>
            </>}
          </div>
          <div className="px-4 pb-4 pt-3 md:px-6">
            <p className="mb-3 text-center text-sm text-ivory/80">{photos[cur]?.alt}</p>
            {n > 1 && (
              <div className="no-scrollbar relative flex gap-2 overflow-x-auto md:justify-center" role="tablist" aria-label="Photo thumbnails">
                {photos.map((p, i) => (
                  <button key={`${p.src}-${i}`} id={`thumb-${i}`} type="button" role="tab" aria-selected={i === cur} aria-label={`Photo ${i + 1}`} onClick={() => api?.scrollTo(i)} className={cn("relative h-14 w-20 shrink-0 overflow-hidden rounded-[8px] border-2 transition-[border-color,opacity]", i === cur ? "border-bronze-2" : "border-transparent opacity-60 hover:opacity-100")}>
                    <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Gallery({ keys, plain }: { keys: PhotoKey[]; plain?: boolean }) {
  const photos = useMemo(() => keys.map(pic), [keys]);
  const n = photos.length;
  const [open, setOpen] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  // The first photo gets the whole connection. The rest start loading once it has arrived (or after 4s).
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 4000); return () => clearTimeout(t); }, []);
  // Slides move on their own every 3 seconds. Hover or touch pauses; it picks up again afterwards.
  const autoplay = useMemo(() => (n > 1 && typeof window !== "undefined" && !matchMedia("(prefers-reduced-motion: reduce)").matches ? Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true }) : null), [n]);
  const [ref, api] = useEmblaCarousel({ loop: n > 1 }, autoplay ? [autoplay] : []);
  useEffect(() => { if (!api) return; const f = () => setSlide(api.selectedScrollSnap()); f(); api.on("select", f); return () => { api.off("select", f); }; }, [api]);
  useEffect(() => { const ap = api?.plugins().autoplay; if (!ap) return; if (open !== null) ap.stop(); else if (!ap.isPlaying()) ap.play(); }, [open, api]);
  useEffect(() => { centreThumb(`gt-${slide}`); }, [slide]);
  const show = useCallback((i: number) => setOpen(i), []);
  const go = (i: number) => { api?.scrollTo(i); };

  return (
    <>
      <div className={plain ? "" : "rounded-[22px] border border-line bg-white p-1.5 card-shadow md:p-2.5"}>
      <div className="relative" role="region" aria-roledescription="carousel" aria-label="Property photos">
        <div ref={ref} className={plain ? "overflow-hidden" : "overflow-hidden rounded-[16px] md:rounded-[18px]"}>
          <div className="flex">
            {photos.map((p, i) => (
              <div key={`${p.src}-${i}`} className="relative aspect-[4/3] min-w-0 shrink-0 grow-0 basis-full md:aspect-auto md:h-[min(62vh,580px)]" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>
                <button type="button" onClick={() => show(i)} aria-label={`Open photo ${i + 1}: ${p.alt}`} className="absolute inset-0 block cursor-zoom-in">
                  {i === 0 || ready ? <FitImage p={p} priority={i === 0} sizes="(min-width:1024px) 1300px, 100vw" onLoaded={i === 0 ? () => setReady(true) : undefined} /> : <span className="absolute inset-0 bg-sand" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/55 to-transparent ${plain ? "" : "rounded-b-[16px] md:rounded-b-[18px]"}`} />
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 md:inset-x-5 md:bottom-4">
          <p className="min-w-0 truncate text-[12px] font-medium text-white/95 md:text-sm">{photos[slide]?.alt}</p>
          <div className="pointer-events-auto flex shrink-0 items-center gap-2">
            {n > 1 && n <= 7 && <div className="flex gap-1 md:hidden" aria-hidden>{photos.map((_, i) => <span key={i} className={cn("block h-1.5 rounded-full bg-white transition-all", i === slide ? "w-4" : "w-1.5 opacity-60")} />)}</div>}
            <button type="button" onClick={() => show(slide)} className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-white px-3 text-[12px] font-semibold text-ink md:h-10 md:px-4 md:text-sm"><Expand className="size-4" />{n > 1 ? <><span className="md:hidden">{slide + 1}/{n}</span><span className="hidden md:inline">View all {n} photos</span></> : <span>Full view</span>}</button>
          </div>
        </div>
        {n > 1 && <>
          <button type="button" aria-label="Previous photo" onClick={() => api?.scrollPrev()} className="absolute left-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-lg backdrop-blur transition-colors hover:bg-white md:grid"><ArrowLeft className="size-5" /></button>
          <button type="button" aria-label="Next photo" onClick={() => api?.scrollNext()} className="absolute right-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-lg backdrop-blur transition-colors hover:bg-white md:grid"><ArrowRight className="size-5" /></button>
          <span className="pointer-events-none absolute right-4 top-4 rounded-[6px] bg-ink/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur md:hidden">{slide + 1} / {n}</span>
        </>}
      </div>

      {n > 1 && (
        <div className="no-scrollbar relative mt-1.5 flex gap-1.5 overflow-x-auto md:mt-2.5 md:gap-2" role="tablist" aria-label="Photo thumbnails">
          {photos.map((p, i) => (
            <button key={`${p.src}-${i}`} id={`gt-${i}`} type="button" role="tab" aria-selected={i === slide} aria-label={`Show photo ${i + 1}`} onClick={() => go(i)} className={cn("relative h-12 w-16 shrink-0 overflow-hidden border-2 md:h-[68px] md:w-[104px] transition-[border-color,opacity]", plain ? "" : "rounded-[8px] md:rounded-[10px]", i === slide ? "border-bronze" : "border-transparent opacity-60 hover:opacity-100")}>
              {ready ? <Image src={p.src} alt="" fill sizes="104px" className="object-cover" /> : <span className="absolute inset-0 bg-sand" />}
            </button>
          ))}
        </div>
      )}
      </div>
      {open !== null && <Lightbox photos={photos} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
