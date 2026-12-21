import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { pic } from "@/lib/data";
import { getBuildersRich, getListings } from "@/lib/store";

const initials = (n: string) => n.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export async function Developers() {
  const [BUILDERS, LISTINGS] = await Promise.all([getBuildersRich(), getListings()]);
  const active = BUILDERS.filter((b) => LISTINGS.some((l) => l.builder === b.name));
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {active.map((b) => {
          const ls = LISTINGS.filter((l) => l.builder === b.name);
          return (
            <li key={b.name}>
              <Link href={`/properties?builder=${encodeURIComponent(b.name)}`} className="group relative flex h-full flex-col gap-4 rounded-[16px] border border-line bg-white p-4 card-shadow transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-bronze-2/70 md:p-6">
                {b.image ? (
                  <span className="relative grid size-12 place-items-center overflow-hidden rounded-[12px] bg-sand md:size-14">
                    <Image src={pic(b.image).src} alt={b.name} fill sizes="(min-width:768px) 56px, 48px" className="object-cover" />
                  </span>
                ) : (
                  <span className="grid size-12 place-items-center rounded-[12px] bg-forest text-[15px] font-bold tracking-wide text-bronze-2 md:size-14 md:text-lg">{initials(b.name)}</span>
                )}
                <span className="grid gap-0.5"><span className="text-[15px] font-bold leading-snug md:text-lg">{b.name}</span><span className="text-[12px] text-muted md:text-sm">{ls.length} {ls.length === 1 ? "project" : "projects"}</span></span>
                <ArrowUpRight className="absolute right-4 top-4 size-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bronze md:right-5 md:top-5 md:size-5" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
