import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building2, MapPin } from "@/components/ui/icons";
import { fmtPrice, pic, type Listing } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CardActions } from "./card-actions";
import { ShortlistButton } from "@/components/site/shortlist-button";

/** mobileRow: below md the card becomes a compact list row (photo left, details right). */
export function PropertyCard({ l, priority, className, horizontal, mobileRow, actions = true, sizes = "(min-width:1024px) 30vw, (min-width:640px) 45vw, 70vw" }: { l: Listing; priority?: boolean; className?: string; horizontal?: boolean; mobileRow?: boolean; actions?: boolean; sizes?: string }) {
  const p = pic(l.photos[0]);
  return (
    <article className={cn("group relative overflow-hidden rounded-[16px] border border-line bg-white card-shadow transition-[box-shadow,transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-bronze-2/60 hover:shadow-[0_2px_4px_rgb(15_44_37/0.06),0_30px_60px_-24px_rgb(15_44_37/0.4)]",
      horizontal ? "grid sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : mobileRow ? "grid grid-cols-[116px_minmax(0,1fr)] md:grid-cols-1" : "grid content-start", className)}>
      <div className={cn("relative overflow-hidden bg-sand", horizontal ? "aspect-[4/3] sm:aspect-auto sm:min-h-64" : mobileRow ? "aspect-square md:aspect-[4/4.4]" : "aspect-[4/4.4]")}>
        <Image src={p.src} placeholder="blur" blurDataURL={p.blur} alt={p.alt} fill sizes={mobileRow ? "(min-width:1024px) 30vw, (min-width:768px) 45vw, 116px" : sizes} priority={priority} className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 to-ink/10" />
        <div className={cn("absolute left-3 top-3 flex gap-1.5", mobileRow && "hidden md:flex")}>
          <span className="rounded-[6px] bg-white/90 px-2.5 py-1 text-[12px] font-semibold backdrop-blur">{l.city}</span>
          {l.featured && <span className="rounded-[6px] bg-bronze-2 px-2.5 py-1 text-[12px] font-bold text-ink">Featured</span>}
        </div>
        {l.status && <span className={cn("absolute right-3 top-3 rounded-[6px] bg-forest/90 px-2.5 py-1 text-[11px] font-semibold text-ivory backdrop-blur", mobileRow && "hidden md:block")}>{l.status}</span>}
        <ShortlistButton slug={l.slug} name={l.name} className={cn("absolute right-3 top-11", mobileRow ? "size-8 [&_svg]:size-4 md:size-10 md:[&_svg]:size-5" : "size-10")} />
        <div className={cn("absolute inset-x-3 bottom-3 text-white", mobileRow && "hidden md:block")}>
          <p className="text-[11px] font-medium text-white/80">Starting</p>
          <p className="text-lg font-bold leading-tight tracking-tight">{fmtPrice(l.price)}</p>
        </div>
      </div>
      <div className="grid min-w-0 content-between gap-3 p-3.5 md:p-5">
        <div className="grid gap-1">
          <h3 className="text-[1.02rem] font-bold leading-snug md:text-[1.15rem]"><Link href={`/properties/${l.slug}`} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">{l.name}</Link></h3>
          <p className="flex items-start gap-1.5 text-[13px] text-ink-2 md:text-sm"><MapPin className="mt-0.5 size-3.5 shrink-0 text-bronze" /><span>{l.locality}, {l.city}</span></p>
          <p className="text-[12px] text-muted md:text-[13px]">by {l.builder}</p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-sand px-2.5 py-1 text-[12px] font-semibold text-ink-2"><Building2 className="size-3.5" />{l.type}</span>
          <span className={cn("hidden text-sm font-semibold text-forest md:inline-flex md:items-center md:gap-1", mobileRow && "md:inline-flex")}>View <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
          <strong className="text-[13px] font-bold md:hidden">{fmtPrice(l.price)}</strong>
        </div>
        {actions && <CardActions name={l.name} slug={l.slug} />}
      </div>
    </article>
  );
}
