import { requirePageAdmin } from "@/lib/admin-guard";
import { getAbout, getHome, getMeta, getSite } from "@/lib/store";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  validation: "Please check the fields and try again.",
  csrf: "Security check failed. Reload the page and try again.",
  db: "The database could not save this. Please try again.",
};

function Field({ label, name, value, textarea = false, help }: { label: string; name: string; value: string; textarea?: boolean; help?: string }) {
  const id = `s-${name}`;
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} name={name} rows={4} defaultValue={value} />
      ) : (
        <input id={id} name={name} type="text" defaultValue={value} />
      )}
      {help ? <p className="admin-help">{help}</p> : null}
    </div>
  );
}

export default async function SiteSettings({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const { csrf } = await requirePageAdmin();
  const [site, meta, home, about] = await Promise.all([getSite(), getMeta(), getHome(), getAbout()]);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>Site Settings</h1>
          <p>Contact details, tracking, homepage text and the About page — one place.</p>
        </div>
      </div>
      {sp.saved ? <div className="admin-flash admin-flash--ok">Saved ✓ The website is updated.</div> : null}
      {sp.error ? <div className="admin-flash admin-flash--error">{ERROR_MESSAGES[sp.error] || "Something went wrong."}</div> : null}

      <form className="admin-form" action="/api/admin/site" method="post" encType="multipart/form-data">
        <input type="hidden" name="_csrf" value={csrf} />

        <fieldset className="admin-fieldset">
          <legend>Contact details (shown across the website)</legend>
          <Field label="Site name" name="site_name" value={site.name} />
          <Field label="Phone (display)" name="site_phone" value={site.phone} />
          <Field label="WhatsApp number (digits only, with country code)" name="site_whatsapp" value={site.whatsapp} help="Example: 919876543210 — this number receives website enquiries on WhatsApp." />
          <Field label="Email" name="site_email" value={site.email} />
          <Field label="Office address" name="site_address" value={site.address} />
          <Field label="Working hours" name="site_hours" value={site.hours} />
        </fieldset>

        <fieldset className="admin-fieldset">
          <legend>Tracking (ads)</legend>
          <Field label="Meta Pixel ID" name="meta_pixel" value={meta.pixelId} help="Leave blank to disable Meta tracking." />
          <Field label="Google Tag Manager ID (optional)" name="meta_gtm" value={meta.gtmId} help="Example: GTM-XXXXXXX. Leave blank if not used." />
        </fieldset>

        <fieldset className="admin-fieldset">
          <legend>Homepage text</legend>
          <Field label="Hero badge line" name="home_badge" value={home.heroBadge} />
          <Field label="Hero heading" name="home_title" value={home.heroTitle} />
          <Field label="Hero sub-text" name="home_sub" value={home.heroSub} textarea />
          <Field label="Why-choose-us points (one per line: Title | Text)" name="home_why" value={home.whyPoints.map((p) => `${p.title} | ${p.text}`).join("\n")} textarea />
          <Field label="Homepage FAQ (one per line: Question? | Answer)" name="home_faq" value={home.faqItems.map(([q, a]) => `${q} | ${a}`).join("\n")} textarea />
          <Field label="Bottom CTA heading" name="home_cta_title" value={home.ctaTitle} />
          <Field label="Bottom CTA text" name="home_cta_text" value={home.ctaText} textarea />
        </fieldset>

        <fieldset className="admin-fieldset">
          <legend>About page text</legend>
          <Field label="Heading" name="about_title" value={about.heroTitle} />
          <Field label="Sub-heading" name="about_text" value={about.heroText} />
          <Field label="Lead line" name="about_lead" value={about.lead} textarea />
          <Field label="Paragraph" name="about_para" value={about.para} textarea />
          <Field label="How we work steps (one per line: Title | Text)" name="about_steps" value={about.steps.map((s) => `${s.title} | ${s.text}`).join("\n")} textarea />
        </fieldset>

        <div className="admin-row">
          <button className="admin-btn admin-btn--primary" type="submit">Save settings</button>
        </div>
      </form>
    </>
  );
}
