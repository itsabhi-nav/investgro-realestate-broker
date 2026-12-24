import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "@/components/ui/icons";
import { fmtPrice, pic, type Listing } from "@/lib/data";
import { getListings } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ShortlistButton } from "@/components/site/shortlist-button";

function Tile({ l, big, priority }: { l: Listing; big?: boolean; priority?: boolean }) {
  const p = pic(l.photos[0]);
  return (
    <article className={cn("group relative isolate overflow-hidden rounded-[18px] bg-ink text-white card-shadow", big ? "min-h-[440px] md:row-span-2 md:min-h-[560px]" : "min-h-[280px]")}>
      <Image src={p.src} alt={p.alt} placeholder="blur" blurDataURL={p.blur} fill priority={priority} sizes={big ? "(min-width:768px) 58vw, 100vw" : "(min-width:768px) 40vw, 100vw"} className="-z-10 object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />
      <Link href={`/properties/${l.slug}`} aria-label={`${l.name}, ${l.locality}, ${l.city}. View project`} className="absolute inset-0 z-10 focus-visible:outline-offset-[-4px]"><span className="sr-only">View {l.name} in {l.locality}, {l.city}</span></Link>
      <div className="relative z-20 flex items-start justify-between p-4 md:p-5 pointer-events-none">
        <span className="rounded-[6px] bg-bronze-2 px-2.5 py-1 text-[12px] font-bold text-ink">Featured</span>
        <span className="pointer-events-auto"><ShortlistButton slug={l.slug} name={l.name} className="size-10" /></span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 grid gap-2 p-4 md:p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-[6px] bg-white/15 px-2.5 py-1 text-[12px] font-semibold backdrop-blur"><MapPin className="size-3.5" />{l.locality}, {l.city}</span>
        <h3 className={cn("font-bold leading-tight tracking-tight", big ? "text-2xl md:text-4xl" : "text-xl md:text-2xl")}>{l.name}</h3>
        <div className="flex items-end justify-between gap-3">
          <p className="text-sm text-white/80">by {l.builder}<span className="mt-0.5 block font-semibold text-white">{fmtPrice(l.price)}</span></p>
          <span className="grid size-11 place-items-center rounded-full bg-white text-ink transition-[background-color,transform] duration-300 group-hover:bg-bronze-2 group-hover:-translate-y-0.5"><ArrowUpRight className="size-5" /></span>
        </div>
      </div>
    </article>
  );
}

export async function FeaturedBento() {
  const LISTINGS = await getListings();
  const f = LISTINGS.filter((l) => l.featured);
  return (
    <div className="grid gap-4 md:grid-cols-[1.35fr_1fr] md:gap-5">
      <Tile l={f[0]} big priority />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-5">{f.slice(1).map((l) => <Tile key={l.slug} l={l} />)}</div>
    </div>
  );
}
