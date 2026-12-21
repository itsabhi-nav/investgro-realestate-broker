import { NextResponse } from "next/server";
import { z } from "zod";
import { dbReady, qFirst, qRun } from "@/lib/db";

// Every public form posts here first (lead saved to D1), then the browser
// continues to WhatsApp exactly as before. DB absent -> 503 with the old message.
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
  const v = parsed.data;
  if (!(await dbReady())) {
    return NextResponse.json({ ok: false, error: "Enquiries are temporarily unavailable. Please call or contact us on WhatsApp." }, { status: 503 });
  }
  try {
    // Basic anti-spam: at most 5 enquiries per phone number in 10 minutes.
    const recent = await qFirst<{ n: number }>(
      `SELECT COUNT(*) AS n FROM leads WHERE phone=? AND created_at >= datetime('now','-10 minutes')`,
      [v.phone]
    ).catch(() => null);
    if ((recent?.n ?? 0) >= 5) {
      return NextResponse.json({ ok: false, error: "Too many enquiries from this number. Please try again in a few minutes or call us." }, { status: 429 });
    }
    await qRun(
      `INSERT INTO leads (id, name, phone, email, property, kind, message, purpose, timeline, visit_date, visit_time, visit_mode, source, status)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,'new')`,
      [
        crypto.randomUUID(), v.name.trim(), v.phone, v.email || null, v.property || null, v.kind,
        v.message || null, v.purpose || null, v.timeline || null, v.date || null, v.time || null, v.mode || null, v.source || null,
      ]
    );
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.warn("[enquiry] insert failed:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: "Enquiries are temporarily unavailable. Please call or contact us on WhatsApp." }, { status: 503 });
  }
}
