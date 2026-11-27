import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { BUILDERS, LISTINGS } from "@/lib/data";

const initials = (n: string) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function Developers() {
  const active = BUILDERS.filter((b) => LISTINGS.some((l) => l.builder === b));
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {active.map((b) => {
          const ls = LISTINGS.filter((l) => l.builder === b);
          return (
            <li key={b}>
              <Link href={`/properties?builder=${encodeURIComponent(b)}`} className="group relative flex h-full flex-col gap-4 rounded-[16px] border border-line bg-white p-4 card-shadow transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-bronze-2/70 md:p-6">
                <span className="grid size-12 place-items-center rounded-[12px] bg-forest text-[15px] font-bold tracking-wide text-bronze-2 md:size-14 md:text-lg">{initials(b)}</span>
                <span className="grid gap-0.5"><span className="text-[15px] font-bold leading-snug md:text-lg">{b}</span><span className="text-[12px] text-muted md:text-sm">{ls.length} {ls.length === 1 ? "project" : "projects"}</span></span>
                <ArrowUpRight className="absolute right-4 top-4 size-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze md:right-5 md:top-5 md:size-5" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
