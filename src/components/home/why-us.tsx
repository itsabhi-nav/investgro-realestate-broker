import { CalendarCheck, Handshake, ListChecks, ShieldCheck } from "@/components/ui/icons";
import { IconBadge } from "@/components/ui/icon-badge";
import { Reveal } from "@/components/site/reveal";

const POINTS = [
  [ShieldCheck, "Honest guidance", "What a project really is, and what to ask before you commit."],
  [ListChecks, "A shortlist that fits", "City, developer, type and budget, narrowed with you."],
  [CalendarCheck, "Visits arranged", "Site visits, calls or video walkthroughs, at your time."],
  [Handshake, "Support to the keys", "Loan, paperwork and registration with one contact."],
] as const;

export function WhyUs({ points }: { points?: { title: string; text: string }[] } = {}) {
  const PTS = points && points.length === 4 ? points.map((p, i) => [POINTS[i][0], p.title, p.text] as const) : POINTS;
  return (
    <ul className="grid grid-cols-2 gap-2.5 md:gap-5 lg:grid-cols-4">
      {PTS.map(([Icon, t, d], i) => (
        <li key={t} className="contents">
          <Reveal delay={i * 0.05} className="group relative overflow-hidden rounded-[16px] border border-line bg-white p-3.5 card-shadow transition-colors hover:border-bronze-2/70 md:p-7">
            <span aria-hidden className="absolute right-3 top-2 text-[2rem] font-bold leading-none text-line transition-colors group-hover:text-bronze-2/50 md:right-6 md:top-5 md:text-[3rem]">{String(i + 1).padStart(2, "0")}</span>
            <IconBadge icon={Icon} size="sm" className="md:size-14 [&_svg]:md:size-7" />
            <h3 className="mt-3 text-[15px] font-bold leading-snug md:mt-6 md:text-lg">{t}</h3>
            <p className="mt-1 text-[12.5px] leading-snug text-ink-2 md:mt-2 md:text-[15px] md:leading-relaxed">{d}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
