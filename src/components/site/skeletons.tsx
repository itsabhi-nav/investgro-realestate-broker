import { cn } from "@/lib/utils";

export const Skel = ({ className }: { className?: string }) => <div aria-hidden className={cn("skel rounded-[12px]", className)} />;
const wrap = "mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12";

export function CardSkeleton({ row }: { row?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-[16px] border border-line bg-white", row ? "grid grid-cols-[116px_1fr] md:grid-cols-1" : "")}>
      <Skel className={cn("rounded-none", row ? "aspect-square md:aspect-[4/4.4]" : "aspect-[4/4.4]")} />
      <div className="grid gap-2.5 p-3.5 md:p-5"><Skel className="h-5 w-3/4" /><Skel className="h-4 w-1/2" /><Skel className="mt-2 h-10 w-full" /></div>
    </div>
  );
}
export function GridSkeleton({ n = 6 }: { n?: number }) {
  return <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">{Array.from({ length: n }).map((_, i) => <CardSkeleton key={i} row />)}</div>;
}
export function PageSkeleton() {
  return (
    <div className={cn(wrap, "py-8 md:py-14")} role="status" aria-label="Loading">
      <Skel className="h-4 w-40" /><Skel className="mt-5 h-10 w-2/3 max-w-xl" /><Skel className="mt-3 h-5 w-1/2 max-w-md" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"><Skel className="h-56" /><Skel className="h-56" /><Skel className="h-56" /></div>
    </div>
  );
}
export function ListingsSkeleton() {
  return (
    <div role="status" aria-label="Loading properties">
      <div className="border-b border-line bg-white"><div className={cn(wrap, "py-4")}><div className="grid gap-3 md:grid-cols-4"><Skel className="h-12 md:col-span-1" /><Skel className="hidden h-12 md:block" /><Skel className="hidden h-12 md:block" /><Skel className="hidden h-12 md:block" /></div></div></div>
      <div className={cn(wrap, "py-6 md:py-12")}><Skel className="mb-6 h-8 w-44" /><GridSkeleton /></div>
    </div>
  );
}
export function DetailSkeleton() {
  return (
    <div className={cn(wrap, "pt-6 md:pt-10")} role="status" aria-label="Loading property">
      <Skel className="h-4 w-56" /><Skel className="mt-5 h-6 w-24" /><Skel className="mt-3 h-10 w-2/3 max-w-lg" /><Skel className="mt-3 h-5 w-1/2 max-w-sm" />
      <Skel className="mt-6 h-24 rounded-[18px]" />
      <div className="mt-4 rounded-[22px] border border-line bg-white p-2 md:p-2.5"><Skel className="aspect-[4/3] w-full rounded-[16px] md:aspect-auto md:h-[min(62vh,580px)]" /><div className="mt-2 flex gap-2"><Skel className="h-12 w-16 md:h-[68px] md:w-[104px]" /><Skel className="h-12 w-16 md:h-[68px] md:w-[104px]" /><Skel className="h-12 w-16 md:h-[68px] md:w-[104px]" /></div></div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]"><div className="grid gap-4"><Skel className="h-8 w-48" /><Skel className="h-24" /><Skel className="h-40" /></div><Skel className="h-96 rounded-[20px]" /></div>
    </div>
  );
}
