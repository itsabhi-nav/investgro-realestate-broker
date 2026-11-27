import Image from "next/image";
import Link from "next/link";
import { pic, type PhotoKey } from "@/lib/data";

export function PageHero({ title, text, photo, crumb }: { title: string; text?: string; photo: PhotoKey; crumb: string }) {
  const p = pic(photo);
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={p.src} alt="" fill priority sizes="100vw" placeholder="blur" blurDataURL={p.blur} className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(7_20_17/0.88),rgb(7_20_17/0.55)),linear-gradient(to_top,rgb(7_20_17/0.5),transparent)]" />
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-8 md:px-8 md:pb-16 md:pt-14 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-5 flex gap-2 text-[13px] text-white/75"><Link className="hover:text-white hover:underline" href="/">Home</Link><span aria-hidden>/</span><span className="text-white">{crumb}</span></nav>
        <span className="gold-rule mb-4" />
        <h1 className="max-w-[18ch] text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">{title}</h1>
        {text && <p className="mt-3 max-w-md text-[15px] text-white/80 md:text-base">{text}</p>}
      </div>
    </section>
  );
}
