import { NextResponse } from "next/server";
import { requireAdminApi, verifyCsrf } from "@/lib/auth";
import { qRun } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { ABOUT_DEFAULT, HOME_DEFAULT, SITE_DEFAULT } from "@/lib/defaults";

export const dynamic = "force-dynamic";

function lines(form: FormData, name: string): string[] {
  return String(form.get(name) || "").split(/\r?\n/).map((s) => s.replace(/<[^>]*>/g, "").trim()).filter(Boolean);
}

export async function POST(req: Request) {
  const session = await requireAdminApi(req);
  if (!session) return NextResponse.redirect(new URL("/admin/login", req.url), { status: 303 });
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.redirect(new URL("/admin/site?error=validation", req.url), { status: 303 });
  if (!(await verifyCsrf(req, form.get("_csrf")))) return NextResponse.redirect(new URL("/admin/site?error=csrf", req.url), { status: 303 });

  const clean = (v: string) => v.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  const str = (n: string, fallback: string) => {
    const v = clean(String(form.get(n) || ""));
    return v || fallback;
  };

  const site = {
    name: str("site_name", SITE_DEFAULT.name),
    email: str("site_email", SITE_DEFAULT.email),
    phone: str("site_phone", SITE_DEFAULT.phone),
    whatsapp: str("site_whatsapp", SITE_DEFAULT.whatsapp).replace(/[^\d]/g, ""),
    address: str("site_address", SITE_DEFAULT.address),
    hours: str("site_hours", SITE_DEFAULT.hours),
  };
  // Pixel/GTM IDs are interpolated into inline scripts on the public site — allowlist their formats strictly.
  const pixelRaw = String(form.get("meta_pixel") || "").trim();
  const gtmRaw = String(form.get("meta_gtm") || "").trim();
  const meta = {
    pixelId: /^\d{10,20}$/.test(pixelRaw) ? pixelRaw : "",
    gtmId: /^GTM-[A-Z0-9]{4,12}$/i.test(gtmRaw) ? gtmRaw.toUpperCase() : "",
  };
  const whyPoints = lines(form, "home_why").map((line) => {
    const i = line.indexOf("|");
    return i >= 0 ? { title: line.slice(0, i).trim(), text: line.slice(i + 1).trim() } : { title: line, text: "" };
  });
  const faqItems = lines(form, "home_faq").map((line) => {
    const i = line.indexOf("|");
    return (i >= 0 ? [line.slice(0, i).trim(), line.slice(i + 1).trim()] : [line, ""]) as [string, string];
  });
  const home = {
    heroBadge: str("home_badge", HOME_DEFAULT.heroBadge),
    heroTitle: str("home_title", HOME_DEFAULT.heroTitle),
    heroSub: str("home_sub", HOME_DEFAULT.heroSub),
    whyPoints: whyPoints.length ? whyPoints : HOME_DEFAULT.whyPoints,
    faqItems: faqItems.length ? faqItems : (HOME_DEFAULT.faqItems as [string, string][]),
    ctaTitle: str("home_cta_title", HOME_DEFAULT.ctaTitle),
    ctaText: str("home_cta_text", HOME_DEFAULT.ctaText),
  };
  const steps = lines(form, "about_steps").map((line) => {
    const i = line.indexOf("|");
    return i >= 0 ? { title: line.slice(0, i).trim(), text: line.slice(i + 1).trim() } : { title: line, text: "" };
  });
  const about = {
    heroTitle: str("about_title", ABOUT_DEFAULT.heroTitle),
    heroText: str("about_text", ABOUT_DEFAULT.heroText),
    lead: str("about_lead", ABOUT_DEFAULT.lead),
    para: str("about_para", ABOUT_DEFAULT.para),
    steps: steps.length ? steps : ABOUT_DEFAULT.steps,
  };

  try {
    for (const [key, value] of [["site", site], ["meta", meta], ["home", home], ["about", about]] as const) {
      await qRun("INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at", [key, JSON.stringify(value)]);
    }
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    const code = message.includes("D1_NOT_CONFIGURED") ? "db" : "db";
    console.warn("[admin/site] failed:", message);
    return NextResponse.redirect(new URL(`/admin/site?error=${code}`, req.url), { status: 303 });
  }
  await logAudit({ admin: session.sub, action: "update", entity: "site", entityId: "settings", diff: { keys: ["site", "meta", "home", "about"] } });
  return NextResponse.redirect(new URL("/admin/site?saved=1", req.url), { status: 303 });
}
