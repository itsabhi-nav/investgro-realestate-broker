"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Compare, Home, MessageCircle, Phone, Send } from "@/components/ui/icons";
import { useCompare } from "./compare";
import { telHrefFor, track, waLinkFor } from "@/lib/contact";
import { useSite } from "./site-data";
import { cn } from "@/lib/utils";
import { useLead } from "./lead";

export function MobileBar() {
  const path = usePathname();
  const lead = useLead();
  const site = useSite();
  const telHref = telHrefFor(site);
  const { slugs } = useCompare();
  if (/^\/properties\/.+/.test(path)) return null; // property pages carry their own action bar
  const item = "relative flex h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors";
  const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <nav aria-label="Quick actions" className="pb-safe fixed inset-x-0 bottom-0 z-[250] grid grid-cols-6 border-t border-line bg-white/95 backdrop-blur-xl md:hidden">
      <Link href="/" className={cn(item, "before:absolute before:top-0 before:h-0.5 before:w-8", on("/") ? "text-forest before:bg-bronze-2" : "text-muted before:bg-transparent")}><Home className="size-5" />Home</Link>
      <Link href="/properties" className={cn(item, "before:absolute before:top-0 before:h-0.5 before:w-8", on("/properties") ? "text-forest before:bg-bronze-2" : "text-muted before:bg-transparent")}><Building2 className="size-5" />Properties</Link>
      <Link href="/compare" className={cn(item, "before:absolute before:top-0 before:h-0.5 before:w-8", on("/compare") ? "text-forest before:bg-bronze-2" : "text-muted before:bg-transparent")}><span className="relative"><Compare className="size-5" />{slugs.length > 0 && <span className="absolute -right-2.5 -top-1.5 grid size-4 place-items-center rounded-full bg-bronze-2 text-[10px] font-bold text-ink">{slugs.length}</span>}</span>Compare</Link>
      <a href={telHref} onClick={() => track("call_click", { from: "mobile_bar" })} className={cn(item, "text-forest")}><Phone className="size-5" />Call</a>
      <a href={waLinkFor(site)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "mobile_bar" })} className={cn(item, "text-[#128C4A]")}><MessageCircle className="size-5" />WhatsApp</a>
      <button type="button" onClick={() => lead.open("enquiry")} className={cn(item, "bg-forest text-bronze-2")}><Send className="size-5" />Enquire</button>
    </nav>
  );
}
