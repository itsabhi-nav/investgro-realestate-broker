import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageAdmin } from "@/lib/admin-guard";
import { DELETE_BLOCKED, defaultsFor, getEntity, toFormValue, type Field } from "@/lib/admin-entities";
import { dbReady, qAll, qFirst } from "@/lib/db";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { MediaField, GalleryField, type GalleryRow } from "@/components/admin/MediaFields";
import { pic } from "@/lib/data";
import { getLandingFor } from "@/lib/store";
import { Fragment } from "react";
import { MapPinPicker } from "@/components/admin/MapPinPicker";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  validation: "Please check the required fields (marked *) and try again.",
  duplicate: "A similar item already exists. Change the name/slug a little and save again.",
  db: "The database could not complete this. Please try again.",
  csrf: "Security check failed. Reload the page and try again.",
};

function FieldInput({ field, value, csrf, options, preview, galleryRows }: { field: Field; value: string; csrf: string; options?: { value: string; label: string }[]; preview?: string; galleryRows?: GalleryRow[] }) {
  const id = `f-${field.name}`;
  if (field.type === "checkbox") {
    return (
      <label className="admin-check">
        <input id={id} name={field.name} type="checkbox" value="1" defaultChecked={value === "1"} />
        {field.label}
      </label>
    );
  }
  if (field.type === "select") {
    const opts = options ?? (field.options || []).map((o) => ({ value: o, label: o }));
    return (
      <select id={id} name={field.name} defaultValue={value} required={field.required}>
        <option value="">Select…</option>
        {opts.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    );
  }
  if (field.type === "number") {
    return <input id={id} name={field.name} type="number" step="any" defaultValue={value} />;
  }
  if (field.type === "date") {
    return <input id={id} name={field.name} type="date" defaultValue={value ? value.slice(0, 10) : ""} />;
  }
  if (field.type === "photos1") {
    return <MediaField name={field.name} initialValue={value} initialPreview={preview || ""} csrf={csrf} />;
  }
  if (field.type === "photos") {
    return <GalleryField name={field.name} initialRows={galleryRows || []} csrf={csrf} />;
  }
  if (field.type === "lines" || field.type === "pairlines" || field.type === "floorplans" || field.type === "nearby" || field.type === "faq" || field.type === "sections" || field.type === "textarea") {
    return <textarea id={id} name={field.name} rows={field.type === "textarea" ? 4 : field.type === "sections" ? 14 : 6} defaultValue={value} />;
  }
  return <input id={id} name={field.name} type="text" defaultValue={value} required={field.required} />;
}

export default async function EntityForm({
  params,
  searchParams,
}: {
  params: Promise<{ entity: string; id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { entity, id: rawId } = await params;
  let id = rawId;
  try { id = decodeURIComponent(rawId); } catch { /* keep raw */ }
  const sp = await searchParams;
  const { csrf } = await requirePageAdmin();
  const cfg = getEntity(entity);
  if (!cfg || cfg.hidden || !cfg.fields) notFound();

  const isNew = id === "new";
  let row: Record<string, unknown> | null = null;
  if (!isNew) {
    if (!(await dbReady())) notFound();
    try {
      row = await qFirst(`SELECT * FROM ${cfg.table} WHERE ${cfg.pk} = ?`, [id]);
    } catch {
      row = null;
    }
    if (!row) notFound();
  }
  const defaults = defaultsFor(cfg);
  const values: Record<string, string> = {};
  for (const f of cfg.fields) {
    const rawVal = row ? row[f.name] : defaults[f.name];
    values[f.name] = f.type === "checkbox" ? (rawVal ? "1" : "") : toFormValue(f, rawVal);
  }

  // Properties: split the stored photos list into cover (first) + gallery (rest) for the form.
  if (entity === "properties" && row) {
    try {
      const photos = JSON.parse(String(row.photos || "[]")) as (string | { src: string; w?: number; h?: number; alt?: string })[];
      const line = (it: string | { src: string; w?: number; h?: number; alt?: string }) => (typeof it === "string" ? it : [it.src, it.w ?? "", it.h ?? "", it.alt ?? ""].join(" | "));
      values.cover_photo = photos.length ? line(photos[0]) : "";
      values.gallery = photos.slice(1).map(line).join("\n");
    } catch { /* keep defaults */ }
  }

  // Landing Pages: prefill the text/list fields from the effective config (DB override or derived defaults),
  // so the edit form shows what the live /lp/<slug> page actually renders.
  // Blank stays blank so "leave blank for auto text" still resets to auto.
  if (entity === "landing" && row) {
    try {
      const lg = await getLandingFor(String(id));
      if (lg) {
        const c = lg.c;
        const set = (name: string, val: string) => {
          if (row[name] === null || row[name] === undefined || String(row[name]).trim() === "") values[name] = val;
        };
        set("badge", c.badge || "");
        set("headline", c.headline || "");
        set("sub", c.sub || "");
        set("cta_label", c.ctaLabel || "");
        set("form_title", c.formTitle || "");
        set("form_text", c.formText || "");
        set("highlights", c.highlights.map((h) => `${h.title} | ${h.text}`).join("\n"));
        set("trust", c.trust.join("\n"));
        set("why", c.why.map((h) => `${h.title} | ${h.text}`).join("\n"));
        set("steps", c.steps.map((h) => `${h.title} | ${h.text}`).join("\n"));
        set("faq", c.faq.map(([q, a]) => `${q} | ${a}`).join("\n"));
      }
    } catch { /* keep DB values */ }
  }

  // Dropdown options from master tables (builders / cities / properties).
  const optionsByField: Record<string, { value: string; label: string }[]> = {};
  for (const f of cfg.fields || []) {
    if (f.type !== "select" || !f.optionsFrom) continue;
    const vCol = f.optionValue || f.optionsFrom === "properties" ? (f.optionValue || "slug") : (f.optionValue || "name");
    const lCol = f.optionLabel || "name";
    try {
      const rows = await qAll<Record<string, unknown>>(
        `SELECT ${vCol} AS v, ${lCol} AS l FROM ${f.optionsFrom} WHERE status != 'archived' ORDER BY ${lCol} ASC`
      );
      optionsByField[f.name] = rows.map((r) => ({ value: String(r.v), label: String(r.l) }));
    } catch {
      optionsByField[f.name] = [];
    }
  }

  // Photo previews for MediaField / GalleryField (seeded keys resolve via pic()).
  const previewOf = (ref: string) => {
    const first = String(ref || "").split("|")[0].trim();
    return first ? pic(first).src : "";
  };
  const previewByField: Record<string, string> = {};
  for (const f of cfg.fields || []) {
    if (f.type === "photos1" && values[f.name]) previewByField[f.name] = previewOf(values[f.name]);
  }
  let galleryRows: GalleryRow[] = [];
  if (entity === "properties" && row) {
    try {
      const photos = JSON.parse(String(row.photos || "[]")) as (string | { src: string; w?: number; h?: number; alt?: string })[];
      galleryRows = photos.slice(1).map((it) => {
        if (typeof it === "string") return { value: it, preview: previewOf(it), alt: "" };
        return { value: [it.src, it.w ?? "", it.h ?? "", it.alt ?? ""].join(" | "), preview: it.src, alt: it.alt || "" };
      });
    } catch { galleryRows = []; }
  }

  const sections = new Map<string, Field[]>();
  for (const f of cfg.fields) {
    if (f.auto || f.type === "hidden") continue;
    if (f.createOnly && !isNew) continue;
    const key = f.section || "Details";
    if (!sections.has(key)) sections.set(key, []);
    sections.get(key)!.push(f);
  }

  return (
    <>
      <div className="admin-head">
        <div>
          <p className="admin-muted" style={{ margin: 0 }}>
            <Link href={`/admin/${entity}`}>{cfg.label}</Link>
          </p>
          <h1>{isNew ? cfg.newLabel || "New" : `Edit ${String(row?.name || row?.title || id)}`}</h1>
        </div>
      </div>
      {sp.error ? <div className="admin-flash admin-flash--error">{ERROR_MESSAGES[sp.error] || "Something went wrong. Please try again."}</div> : null}

      <form key={`${entity}-${isNew ? "new" : id}`} className="admin-form" action={`/api/admin/save/${entity}`} method="post" encType="multipart/form-data">
        <input type="hidden" name="_csrf" value={csrf} />
        <input type="hidden" name="_id" value={isNew ? "" : id} />
        {[...sections.entries()].map(([section, fields]) => (
          <fieldset key={section} className="admin-fieldset">
            <legend>{section}</legend>
            {fields.map((f) => (
              <Fragment key={f.name}>
                <div className={`admin-field${["textarea", "lines", "pairlines", "photos", "photos1", "floorplans", "nearby", "faq", "sections"].includes(f.type) ? " admin-field--full" : ""}`}>
                  {f.type !== "checkbox" ? (
                    <label htmlFor={`f-${f.name}`}>
                      {f.label}
                      {f.required ? " *" : ""}
                    </label>
                  ) : null}
                  <FieldInput field={f} value={values[f.name] ?? ""} csrf={csrf} options={optionsByField[f.name]} preview={previewByField[f.name]} galleryRows={f.type === "photos" ? galleryRows : undefined} />
                  {f.help ? <p className="admin-help">{f.help}</p> : null}
                </div>
                {entity === "properties" && f.name === "map_lng" ? (
                  <MapPinPicker
                    key={String(isNew ? "new" : id)}
                    lat={values.map_lat ? Number(values.map_lat) : null}
                    lng={values.map_lng ? Number(values.map_lng) : null}
                    query={[values.name || "", values.locality || "", values.city || ""].filter(Boolean).join(", ")}
                    areaQuery={[values.locality || "", values.city || ""].filter(Boolean).join(", ")}
                  />
                ) : null}
              </Fragment>
            ))}
          </fieldset>
        ))}
        <div className="admin-savebar">
          <button className="admin-btn admin-btn--primary" type="submit">Save changes</button>
          <Link className="admin-btn" href={`/admin/${entity}`}>Cancel</Link>
        </div>
      </form>

      {!isNew && !DELETE_BLOCKED.has(entity) ? (
        <section className="admin-card" style={{ marginTop: 18 }}>
          <h2 style={{ marginTop: 0 }}>Delete</h2>
          <p className="admin-muted">This permanently removes the item from the website and admin.</p>
          <DeleteForm action={`/api/admin/delete/${entity}`} csrf={csrf} id={id} label="Delete permanently" />
        </section>
      ) : null}
    </>
  );
}
