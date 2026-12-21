"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { enquiryWhatsAppLinkFor, track } from "@/lib/contact";
import { useSite, useSiteData } from "@/components/site/site-data";

export type LeadKind = "enquiry" | "visit" | "callback" | "brochure" | "price";
const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10 digit mobile number"),
  email: z.string().email("Enter a valid email").or(z.literal("")).optional(),
  message: z.string().max(1000).optional(),
  property: z.string().optional(),
  date: z.string().optional(),
  time: z.string().optional(),
  mode: z.string().optional(),
  purpose: z.string().optional(),
  timeline: z.string().optional(),
});
type V = z.infer<typeof schema>;

export function EnquiryForm({ kind = "enquiry", property, pickProperty, dark, qualify }: { kind?: LeadKind; property?: string; pickProperty?: boolean; dark?: boolean; qualify?: boolean }) {
  const site = useSite();
  const { listings: LISTINGS } = useSiteData();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema), defaultValues: { property: property ?? "", time: "10:00", mode: "Site visit" } });
  const today = new Date().toISOString().slice(0, 10);
  const onSubmit = async (v: V) => {
    // Save the lead first (same WhatsApp flow afterwards). Failure never blocks the customer.
    try {
      await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: v.name, phone: v.phone, email: v.email || undefined, message: v.message, property: v.property || property, kind, date: v.date, time: v.time, mode: v.mode, purpose: v.purpose, timeline: v.timeline, source: `${location.pathname}${location.search}` }) });
    } catch {}
    const url = enquiryWhatsAppLinkFor(site, { Request: ({ visit: "Site visit", callback: "Call back", brochure: "Brochure", price: "Price and details", enquiry: "Enquiry" } as const)[kind], Name: v.name, Phone: v.phone, Email: v.email, Property: v.property, "Buying for": v.purpose, Timeline: v.timeline, "Preferred date": kind === "visit" ? v.date : undefined, "Preferred time": kind === "visit" ? v.time : undefined, "Meeting preference": kind === "visit" ? v.mode : undefined, Message: v.message, Page: location.pathname });
    track("whatsapp_enquiry", { kind, property: v.property });
    window.location.assign(url);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      {pickProperty && (
        <Field label="Interested in"><Select {...register("property")}><option value="">Not sure yet</option>{LISTINGS.map((l) => <option key={l.slug}>{l.name}</option>)}</Select></Field>
      )}
      <Field label="Full name" error={errors.name?.message}><Input autoComplete="name" aria-invalid={!!errors.name} {...register("name")} /></Field>
      <div className={kind === "callback" || kind === "price" ? "grid gap-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Mobile number" error={errors.phone?.message}><div className="relative"><span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-ink-2">+91</span><Input inputMode="tel" autoComplete="tel-national" maxLength={10} placeholder="10 digit number" className="pl-14" aria-invalid={!!errors.phone} {...register("phone")} /></div></Field>
        {kind !== "callback" && kind !== "price" && <Field label="Email (optional)" error={errors.email?.message}><Input type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} /></Field>}
      </div>
      {qualify && kind !== "callback" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Buying for"><Select {...register("purpose")}><option value="">Select</option><option>Self use</option><option>Investment</option><option>Not sure yet</option></Select></Field>
          <Field label="Planning to buy"><Select {...register("timeline")}><option value="">Select</option><option>Immediately</option><option>Within 3 months</option><option>3 to 6 months</option><option>Just exploring</option></Select></Field>
        </div>
      )}
      {kind === "visit" ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Preferred date"><Input type="date" min={today} {...register("date")} /></Field>
            <Field label="Time"><Select {...register("time")}>{["10:00", "12:00", "14:00", "16:00", "18:00"].map((t) => <option key={t}>{t}</option>)}</Select></Field>
          </div>
          <Field label="How would you like to meet?"><Select {...register("mode")}><option>Site visit</option><option>Phone call</option><option>Video call</option></Select></Field>
        </>
      ) : kind === "enquiry" ? (
        <Field label="How can we help?"><Textarea rows={3} {...register("message")} /></Field>
      ) : null}
      <Button type="submit" variant={dark ? "bronze" : "forest"} size="lg" disabled={isSubmitting} className="mt-1 w-full">
        {isSubmitting && <Loader2 className="animate-spin" />}Continue to WhatsApp
      </Button>
      <p className="text-xs leading-relaxed text-muted">This opens WhatsApp with your details. Please send the message there to complete your enquiry.</p>
    </form>
  );
}
