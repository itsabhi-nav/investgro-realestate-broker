import { NextResponse } from "next/server";
import { z } from "zod";

// Replace the console.log with your CRM, email or database call when the backend is ready.
const schema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().max(1000).optional(),
  property: z.string().optional(),
  kind: z.enum(["enquiry", "visit", "callback", "brochure", "price"]).default("enquiry"),
  date: z.string().optional(),
  time: z.string().optional(),
  mode: z.string().optional(),
  purpose: z.string().optional(),
  source: z.string().max(500).optional(), // page and utm_* of the ad that sent the lead
  timeline: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  return NextResponse.json({ ok: false, error: "Enquiries are temporarily unavailable. Please call or contact us on WhatsApp." }, { status: 503 });
}
