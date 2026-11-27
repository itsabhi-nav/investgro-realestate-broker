"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { Check, Loader2 } from "@/components/ui/icons";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { LISTINGS } from "@/lib/data";
import { track, waForProperty, waLink } from "@/lib/contact";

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
  const [done, setDone] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<V>({ resolver: zodResolver(schema), defaultValues: { property: property ?? "", time: "10:00", mode: "Site visit" } });
  const today = new Date().toISOString().slice(0, 10);
  const onSubmit = async (v: V) => {
    const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, kind, source: location.pathname + location.search }) }).catch(() => null);
    if (!r?.ok) { toast.error("Could not send. Please try again."); return; }
    track("lead_submit", { kind, property: v.property });
    setDone(v.name.split(" ")[0]);
  };
  if (done)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} role="status" className="grid justify-items-start gap-3 rounded-[14px] bg-forest p-8 text-ivory">
        <span className="grid size-12 place-items-center rounded-full bg-bronze-2 text-ink"><Check className="size-6" /></span>
        <p className="font-display text-2xl">Thank you, {done}.</p>
        <p className="text-ivory/75">{({ visit: "We have your visit request and will confirm the time shortly.", callback: "An advisor will call you back shortly.", brochure: "We will send the brochure to you shortly.", price: "We will send the latest prices and floor plans shortly.", enquiry: "We have your enquiry and an advisor will be in touch soon." } as const)[kind]}</p>
        <a href={property ? waForProperty(property) : waLink()} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { from: "lead_success" })} className="mt-2 inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#25D366] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90">Chat on WhatsApp for a faster reply</a>
      </motion.div>
    );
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
        {isSubmitting && <Loader2 className="animate-spin" />}{({ visit: "Request this time", callback: "Call me back", brochure: "Send me the brochure", price: "Send me the details", enquiry: "Send enquiry" } as const)[kind]}
      </Button>
      <p className="text-xs leading-relaxed text-muted">By submitting you agree to be contacted by us about this request. We do not share your details for unrelated marketing.</p>
    </form>
  );
}
