import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "@/components/ui/icons";
import { SITE } from "@/lib/data";
import { ContactTabs } from "@/components/site/contact-tabs";
import { IconBadge } from "@/components/ui/icon-badge";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = { title: "Contact", description: "Send an enquiry or book a site visit, call or video walkthrough.", alternates: { canonical: "/contact" }, openGraph: { url: "/contact" } };
export default async function Contact({ searchParams }: { searchParams: Promise<{ property?: string }> }) {
  const { property } = await searchParams;
  const tel = SITE.phone.replace(/\s/g, "");
  const rows = [[Phone, "Phone", SITE.phone, `tel:${tel}`], [Mail, "Email", SITE.email, `mailto:${SITE.email}`], [MessageCircle, "WhatsApp", "Message us", `https://wa.me/${SITE.whatsapp}`], [MapPin, "Office", SITE.address, ""], [Clock, "Hours", SITE.hours, ""]] as const;
  return (
    <>
      <PageHero title="Talk to an advisor" text="Send an enquiry, or pick a time to visit or call." photo="the-arista-luxe-1" crumb="Contact" />
      <section className="mx-auto grid max-w-[1440px] items-start gap-8 px-5 py-10 md:px-8 md:py-16 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-12">
        <ul className="grid gap-3">
          {rows.map(([Icon, k, v, h]) => (
            <li key={k} className="flex items-center gap-4 rounded-[14px] border border-line bg-white p-4 card-shadow md:p-5">
              <IconBadge icon={Icon} />
              <div className="min-w-0"><p className="text-[13px] text-muted">{k}</p><p className="font-semibold">{h ? <a className="hover:underline" href={h} rel="noopener">{v}</a> : v}</p></div>
            </li>
          ))}
        </ul>
        <ContactTabs property={property} />
      </section>
    </>
  );
}
