import Link from "next/link";

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
      <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-[13px] text-muted"><Link className="hover:text-ink hover:underline" href="/">Home</Link><span aria-hidden>/</span><span className="text-ink">{title}</span></nav>
      <span className="gold-rule mb-4" />
      <h1 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold tracking-tight">{title}</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-2 md:text-base">{intro}</p>
      <div className="mt-10 grid gap-9">
        {sections.map((s) => (
          <section key={s.h}><h2 className="mb-3 text-lg font-bold md:text-xl">{s.h}</h2><div className="grid gap-3 text-[15px] leading-relaxed text-ink-2">{s.p.map((x) => <p key={x}>{x}</p>)}</div></section>
        ))}
      </div>
    </article>
  );
}
