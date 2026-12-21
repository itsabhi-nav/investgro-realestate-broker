// Admin entity registry: one config drives lists, forms, validation, save and delete.
// (Same pattern as Samvad's lib/admin-entities.js, adapted for Investgro.)
// SECURITY: table/column identifiers come only from this file; values are always bound parameters.
//
// Field types: text | textarea | number | select | checkbox | date
//   lines     -> JSON string[]            (one item per line)
//   photos    -> JSON PhotoRef[]          (one per line: "key-or-url" or "url | width | height | alt text")
//   photos1   -> single photo key/URL text (cover photo / city photo / builder image) with upload button
//   pairlines -> JSON [{title,text}]      (one per line: "Title | Text")
//   floorplans-> JSON [{bhk,sqft,price?}] (one per line: "3 BHK | 1450 | 1.6", price optional, in Lakhs)
//   nearby    -> JSON [{kind,name,km}]    (one per line: "School | Delhi Public School | 2")
//   faq       -> JSON [[q,a], ...]        (one per line: "Question? | Answer")
//   sections  -> JSON [{h,p:[]}]          (blocks split by a --- line; first line "H: Heading", then paragraphs)
//
// No slug / order / SEO fields in forms: slug is auto-made from the property name,
// ordering is done with up/down buttons on the list page, SEO is auto-generated on save.

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export type FieldType = "text" | "textarea" | "number" | "select" | "checkbox" | "date" | "lines" | "photos" | "photos1" | "pairlines" | "floorplans" | "nearby" | "faq" | "sections" | "hidden";
export interface Field {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  createOnly?: boolean;
  auto?: string;
  uiOnly?: boolean;
  options?: string[];
  optionsFrom?: string; // table name for select options
  optionValue?: string; // column for option value
  optionLabel?: string; // column for option label
  default?: string | number;
  section?: string;
  help?: string;
  max?: number;
}
export interface EntityCfg {
  label: string;
  table: string;
  pk: string;
  order?: string;
  search?: string[];
  list: string[];
  fields?: Field[];
  timestamps?: boolean;
  readOnly?: boolean;
  hidden?: boolean;
  autoId?: "slug-from-name" | "slug-from-title" | "uuid";
  newLabel?: string;
}

const PUBLISH_STATUS: Field = { name: "status", label: "Publish status", type: "select", options: ["published", "draft", "archived"], default: "published", section: "Publishing", help: "Published = live on the website. Draft = only visible in admin." };

export const ENTITIES: Record<string, EntityCfg> = {
  cities: {
    label: "Cities",
    table: "cities",
    pk: "id",
    order: "ord ASC",
    search: ["name"],
    list: ["name", "note", "status"],
    timestamps: false,
    autoId: "slug-from-name",
    newLabel: "New city",
    fields: [
      { name: "id", label: "ID", type: "hidden", auto: "slug-from-name", createOnly: true },
      { name: "name", label: "City name", type: "text", required: true, section: "City" },
      { name: "photo", label: "City photo", type: "photos1", section: "City", help: "Upload a photo, or paste an existing photo key / URL." },
      { name: "note", label: "Short note", type: "textarea", section: "City" },
      PUBLISH_STATUS,
    ],
  },
  builders: {
    label: "Builders",
    table: "builders",
    pk: "name",
    order: "ord ASC, name ASC",
    search: ["name", "description"],
    list: ["name", "status"],
    timestamps: false,
    newLabel: "New builder",
    fields: [
      { name: "name", label: "Builder name", type: "text", required: true, createOnly: true, section: "Builder", help: "Exact developer name (e.g. Prestige Group). Cannot be changed later." },
      { name: "image", label: "Builder photo / logo", type: "photos1", section: "Builder", help: "Upload a photo or logo. Shown on the homepage builder tile and property pages." },
      { name: "description", label: "About this builder", type: "textarea", section: "Builder", help: "Shown on property pages under \"About the developer\" (when a property has no own text)." },
      PUBLISH_STATUS,
    ],
  },
  properties: {
    label: "Properties",
    table: "properties",
    pk: "slug",
    order: "ord ASC, created_at ASC",
    search: ["name", "builder", "city", "locality"],
    list: ["name", "builder", "city", "price", "construction_status", "status"],
    timestamps: true,
    autoId: "slug-from-name",
    newLabel: "New property",
    fields: [
      PUBLISH_STATUS,
      { name: "name", label: "Property name", type: "text", required: true, section: "Basic", help: "Page address is made automatically from this name." },
      { name: "builder", label: "Builder / Developer", type: "select", optionsFrom: "builders", optionValue: "name", optionLabel: "name", required: true, section: "Basic", help: "Created first in the Builders section." },
      { name: "city", label: "City", type: "select", optionsFrom: "cities", optionValue: "name", optionLabel: "name", required: true, section: "Basic", help: "Created first in the Cities section." },
      { name: "locality", label: "Locality / Sector", type: "text", section: "Basic" },
      { name: "type", label: "Property type", type: "text", default: "Apartment", section: "Basic" },
      { name: "map_lat", label: "Map latitude (exact pin)", type: "number", section: "Map location", help: "Fastest: paste the project's Google Maps link in the box below, or pick a search result, or click the map. Coordinates fill automatically. Leave blank to auto-locate by property name, locality and city." },
      { name: "map_lng", label: "Map longitude (exact pin)", type: "number", section: "Map location", help: "Picking a search result or clicking the map fills both values automatically. Both latitude and longitude are needed together." },
      { name: "cover_photo", label: "Cover photo", type: "photos1", section: "Photos", help: "Upload the main cover photo here." },
      { name: "gallery", label: "Gallery photos", type: "photos", section: "Photos", help: "Upload extra photos here. Order matters — first gallery photo shows second on the website." },
      { name: "price", label: "Starting price", type: "number", section: "Price & facts", help: "160 = ₹1.6 Cr. Leave blank for \"Price on request\"." },
      { name: "price_max", label: "Max price (in Lakhs, optional)", type: "number", section: "Price & facts" },
      { name: "bhk", label: "BHK options (e.g. 3 BHK, 4 BHK)", type: "text", section: "Price & facts" },
      { name: "possession", label: "Possession (e.g. Ready To Move, 2027)", type: "text", section: "Price & facts" },
      { name: "rera", label: "RERA number", type: "text", section: "Price & facts" },
      { name: "construction_status", label: "Status badge", type: "text", section: "Price & facts" },
      { name: "units", label: "Total units", type: "number", section: "Price & facts" },
      { name: "towers", label: "Towers", type: "number", section: "Price & facts" },
      { name: "floors", label: "Floors", type: "number", section: "Price & facts" },
      { name: "acres", label: "Area (acres)", type: "number", section: "Price & facts" },
      { name: "blurb", label: "About this property", type: "textarea", required: true, section: "Content" },
      { name: "developer_about", label: "About the developer (optional)", type: "textarea", section: "Content", help: "Leave blank and the builder's own description (Builders section) is used." },
      { name: "disclaimer", label: "Disclaimer (optional)", type: "textarea", section: "Content", help: "If filled, amenities heading becomes \"Proposed amenities\"." },
      { name: "amenities", label: "Amenities (one per line)", type: "lines", section: "Content" },
      { name: "floor_plans", label: "Floor plans (one per line)", type: "floorplans", section: "Content", help: "Format: BHK | sqft | price in Lakhs (price optional). Example: 3 BHK | 1450 | 160" },
      { name: "nearby", label: "Nearby (one per line)", type: "nearby", section: "Content", help: "Format: type | place name | km. Example: School | Delhi Public School | 2" },
    ],
  },
  landing: {
    label: "Landing Pages",
    table: "landing_configs",
    pk: "slug",
    order: "slug ASC",
    search: ["slug", "badge"],
    list: ["slug", "badge", "enabled", "indexable"],
    timestamps: true,
    newLabel: "New landing page",
    fields: [
      { name: "slug", label: "Property", type: "select", optionsFrom: "properties", optionValue: "slug", optionLabel: "name", required: true, createOnly: true, section: "Page", help: "Landing page URL will be /lp/<property>. Pick the property once." },
      { name: "enabled", label: "Landing page live", type: "checkbox", default: 1, section: "Page", help: "Untick to switch the page off." },
      { name: "indexable", label: "Allow Google to show this page", type: "checkbox", section: "Page", help: "Keep OFF for ad-only pages. ON only for pages meant for Google search." },
      { name: "badge", label: "Badge line (small line above heading)", type: "text", section: "Page", help: "Leave blank for auto text like \"Apartment in Noida\"." },
      { name: "headline", label: "Main heading", type: "text", section: "Page", help: "Leave blank to use the property name." },
      { name: "sub", label: "Intro paragraph", type: "textarea", section: "Page", help: "Leave blank to auto-write from property details." },
      { name: "cta_label", label: "Button text", type: "text", section: "Page", help: "Main button text, e.g. \"Get price and floor plans\"." },
      { name: "form_title", label: "Form heading", type: "text", section: "Page", help: "Heading above the enquiry form." },
      { name: "form_text", label: "Form sub-text (optional)", type: "textarea", section: "Page" },
      { name: "highlights", label: "Highlights (one per line: Title | Text)", type: "pairlines", section: "Page", help: "Key selling points shown under the intro. Leave blank for defaults." },
      { name: "trust", label: "Trust lines (one per line)", type: "lines", section: "Page", help: "Short reassurance lines shown near the form." },
      { name: "why", label: "Why choose us (one per line: Title | Text)", type: "pairlines", section: "Page" },
      { name: "steps", label: "How it works (one per line: Title | Text)", type: "pairlines", section: "Page", help: "Shown near the final enquiry form." },
      { name: "faq", label: "FAQ (one per line: Question? | Answer)", type: "faq", section: "Page" },
    ],
  },
  pages: {
    label: "Legal Pages",
    table: "pages",
    pk: "key",
    order: "key ASC",
    search: ["key", "title"],
    list: ["key", "title"],
    timestamps: true,
    newLabel: "New page",
    fields: [
      { name: "key", label: "Page key", type: "text", required: true, createOnly: true, section: "Page", help: "One of: privacy-policy, terms, cookies (exact spelling)." },
      { name: "title", label: "Page title", type: "text", required: true, section: "Page" },
      { name: "intro", label: "Intro line", type: "textarea", section: "Page" },
      { name: "sections", label: "Sections", type: "sections", section: "Page", help: "Each section starts with \"H: Heading\", then paragraphs. Separate sections with a line containing only ---" },
    ],
  },
  leads: {
    label: "Leads",
    table: "leads",
    pk: "id",
    order: "created_at DESC",
    search: ["name", "phone", "email", "property", "notes"],
    list: ["created_at", "status", "kind", "name", "phone", "property", "follow_up_date"],
    timestamps: true,
    autoId: "uuid",
    newLabel: "Add lead manually",
    fields: [
      { name: "id", label: "ID", type: "hidden", auto: "uuid", createOnly: true },
      { name: "status", label: "Status", type: "select", options: ["new", "contacted", "visit_booked", "qualified", "closed", "lost"], default: "new", section: "Follow-up" },
      { name: "assignee", label: "Assigned to", type: "text", section: "Follow-up" },
      { name: "follow_up_date", label: "Follow-up date", type: "date", section: "Follow-up" },
      { name: "notes", label: "Notes", type: "textarea", section: "Follow-up" },
      { name: "name", label: "Name", type: "text", required: true, section: "Lead" },
      { name: "phone", label: "Phone", type: "text", required: true, section: "Lead" },
      { name: "email", label: "Email", type: "text", section: "Lead" },
      { name: "property", label: "Interested in", type: "text", section: "Lead" },
      { name: "kind", label: "Enquiry type", type: "text", section: "Lead" },
      { name: "message", label: "Message", type: "textarea", section: "Lead" },
      { name: "purpose", label: "Buying for", type: "text", section: "Lead" },
      { name: "timeline", label: "Planning to buy", type: "text", section: "Lead" },
      { name: "visit_date", label: "Visit date", type: "text", section: "Lead" },
      { name: "visit_time", label: "Visit time", type: "text", section: "Lead" },
      { name: "visit_mode", label: "Visit mode", type: "text", section: "Lead" },
      { name: "source", label: "Source page / campaign", type: "text", section: "Lead" },
    ],
  },
  media: {
    label: "Media Library",
    table: "media",
    pk: "id",
    order: "created_at DESC",
    search: ["filename", "r2_key", "title"],
    list: ["filename", "kind", "bytes", "created_at"],
    readOnly: true,
  },
  audit: {
    label: "Activity Log",
    table: "audit_log",
    pk: "id",
    order: "created_at DESC",
    search: ["admin", "action", "entity"],
    list: ["created_at", "admin", "action", "entity", "entity_id"],
    readOnly: true,
  },
};

export const DELETE_BLOCKED = new Set(["audit"]);

export function getEntity(name: string): EntityCfg | null {
  return Object.prototype.hasOwnProperty.call(ENTITIES, name) ? ENTITIES[name] : null;
}

export function entityList(): { key: string; label: string; readOnly?: boolean }[] {
  return Object.entries(ENTITIES)
    .filter(([, cfg]) => !cfg.hidden)
    .map(([key, cfg]) => ({ key, label: cfg.label, readOnly: cfg.readOnly }));
}

export function fieldByName(cfg: EntityCfg, name: string): Field | null {
  return (cfg.fields || []).find((f) => f.name === name) || null;
}

export function defaultsFor(cfg: EntityCfg): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of cfg.fields || []) if (f.default !== undefined && !f.auto) out[f.name] = f.default;
  return out;
}

export function slugify(text: string): string {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['".,!?()[\]{}:;|/\\]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// ---------- parsing / validation ----------

function raw(form: FormData, name: string): string {
  const v = form.get(name);
  return v == null ? "" : String(v);
}

function cap(value: string | null, max: number, label: string): string | null {
  if (value != null && String(value).length > max) throw new ValidationError(`${label} is too long (max ${max} characters).`);
  return value;
}

function parseLines(value: string, label: string, maxItems = 200): string[] {
  const lines = value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (lines.length > maxItems) throw new ValidationError(`${label} can have at most ${maxItems} lines.`);
  return lines;
}

function parsePhotos(value: string, label: string): string {
  const trimmed = value.trim();
  if (trimmed.startsWith("[")) {
    // GalleryField submits JSON directly.
    let arr: unknown;
    try { arr = JSON.parse(trimmed); } catch { throw new ValidationError(`${label} could not be read. Please add the photos again.`); }
    if (!Array.isArray(arr) || arr.length > 40) throw new ValidationError(`${label} can have at most 40 photos.`);
    const items = arr.map((it) => {
      if (typeof it === "string") return it;
      const o = it as { src?: unknown; w?: unknown; h?: unknown; alt?: unknown };
      return { src: String(o.src || ""), w: Number(o.w) || 1600, h: Number(o.h) || 1000, alt: String(o.alt || "") };
    });
    for (const it of items) {
      const src = typeof it === "string" ? it : it.src;
      const ok = src.startsWith("/") || src.startsWith("https://") || src.startsWith("http://") || /^[a-z0-9][a-z0-9-_]*$/i.test(src);
      if (!ok) throw new ValidationError(`${label} has an invalid photo: ${src}`);
    }
    return JSON.stringify(items.filter((it) => (typeof it === "string" ? it : it.src)));
  }
  const items = parseLines(value, label, 40).map((line) => {
    const parts = line.split("|").map((s) => s.trim());
    if (parts.length >= 4 && parts[0] && /^\d+$/.test(parts[1]) && /^\d+$/.test(parts[2])) {
      return { src: parts[0], w: Number(parts[1]), h: Number(parts[2]), alt: parts.slice(3).join(" | ") };
    }
    return parts[0];
  });
  for (const it of items) {
    const src = typeof it === "string" ? it : it.src;
    const ok = src.startsWith("/") || src.startsWith("https://") || src.startsWith("http://") || /^[a-z0-9][a-z0-9-_]*$/i.test(src);
    if (!ok) throw new ValidationError(`${label} has an invalid photo line: ${src}`);
  }
  return JSON.stringify(items);
}

function parsePairLines(value: string, label: string): string | null {
  const lines = parseLines(value, label, 40);
  if (!lines.length) return null;
  const rows = lines.map((line) => {
    const idx = line.indexOf("|");
    return idx >= 0 ? { title: line.slice(0, idx).trim(), text: line.slice(idx + 1).trim() } : { title: line.trim(), text: "" };
  });
  return JSON.stringify(rows);
}

function parseFloorPlans(value: string, label: string): string {
  const rows = parseLines(value, label, 40).map((line) => {
    const [bhk = "", sqft = "", price = ""] = line.split("|").map((s) => s.trim());
    const sq = Number(sqft);
    if (!bhk || !Number.isFinite(sq) || sq <= 0) throw new ValidationError(`${label}: each line must be "BHK | sqft | price".`);
    const row: { bhk: string; sqft: number; price?: number } = { bhk, sqft: sq };
    if (price) {
      const pr = Number(price);
      if (!Number.isFinite(pr) || pr <= 0) throw new ValidationError(`${label}: price must be a number (in Lakhs).`);
      row.price = pr;
    }
    return row;
  });
  return JSON.stringify(rows);
}

function parseNearby(value: string, label: string): string {
  const rows = parseLines(value, label, 40).map((line) => {
    const [kind = "", name = "", km = ""] = line.split("|").map((s) => s.trim());
    const k = Number(km);
    if (!kind || !name || !Number.isFinite(k)) throw new ValidationError(`${label}: each line must be "type | place name | km".`);
    return { kind, name, km: k };
  });
  return JSON.stringify(rows);
}

function parseFaq(value: string, label: string): string | null {
  const lines = parseLines(value, label, 40);
  if (!lines.length) return null;
  const rows = lines.map((line) => {
    const idx = line.indexOf("|");
    if (idx < 0) throw new ValidationError(`${label}: each line must be "Question? | Answer".`);
    return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()] as [string, string];
  });
  return JSON.stringify(rows);
}

function parseSections(value: string, label: string): string {
  if (value.length > 200000) throw new ValidationError(`${label} is too large.`);
  const blocks = value.split(/\r?\n\s*---\s*\r?\n/);
  const out = blocks
    .map((block) => {
      const lines = block.split(/\r?\n/);
      let h = "";
      const body: string[] = [];
      for (const line of lines) {
        if (!h && /^H:\s*/i.test(line.trim())) h = line.trim().replace(/^H:\s*/i, "").trim();
        else body.push(line);
      }
      const p = body.join("\n").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      return { h, p };
    })
    .filter((s) => s.h || s.p.length);
  return JSON.stringify(out);
}

function parseField(f: Field, form: FormData): unknown {
  const label = f.label || f.name;
  const value = raw(form, f.name);

  if (f.type === "checkbox") return form.get(f.name) ? 1 : 0;
  if (f.type === "number") {
    if (!value.trim()) return null;
    const n = Number(value);
    if (!Number.isFinite(n)) throw new ValidationError(`${label} must be a number.`);
    return n;
  }
  if (f.type === "select") {
    if (!value) return f.default !== undefined ? f.default : null;
    if (f.options && !f.options.includes(value)) throw new ValidationError(`${label} has an invalid value.`);
    return cap(value, 500, label);
  }
  if (f.type === "lines") return JSON.stringify(parseLines(value, label));
  if (f.type === "photos") return parsePhotos(value, label);
  if (f.type === "photos1") {
    const first = parseLines(value, label, 1)[0] || "";
    if (first && !/^(https?:\/\/|\/|[a-z0-9][a-z0-9-_]*(\||$))/i.test(first)) {
      // still allow pipe format "url | w | h | alt" as a single line
      if (!first.startsWith("/") && !first.startsWith("http")) throw new ValidationError(`${label} has an invalid photo.`);
    }
    return first || null;
  }
  if (f.type === "pairlines") return parsePairLines(value, label);
  if (f.type === "floorplans") return parseFloorPlans(value, label);
  if (f.type === "nearby") return parseNearby(value, label);
  if (f.type === "faq") return parseFaq(value, label);
  if (f.type === "sections") return parseSections(value, label);

  if (!value) return null;
  const max = f.max || (f.type === "textarea" ? 20000 : 2000);
  return cap(value, max, label);
}

function isRequiredMissing(f: Field, parsed: unknown): boolean {
  if (!f.required) return false;
  return parsed == null || parsed === "" || parsed === "[]" ? true : false;
}

export function parseEntityForm(cfg: EntityCfg, form: FormData): { id: string; data: Record<string, unknown>; isNew: boolean } {
  if (!cfg || cfg.readOnly) throw new ValidationError("This section is read-only.");
  const rawId = String(form.get("_id") ?? "").trim();
  const isNew = !rawId;
  const data: Record<string, unknown> = {};
  for (const f of cfg.fields || []) {
    if (f.uiOnly || f.auto) continue;
    if (f.createOnly && !isNew) continue;
    const parsed = parseField(f, form);
    if (isRequiredMissing(f, parsed)) throw new ValidationError(`${f.label || f.name} is required.`);
    data[f.name] = parsed;
  }
  return { id: rawId, data, isNew };
}

// ---------- display ----------

function tryJson(value: unknown): unknown {
  if (typeof value !== "string") return null;
  const s = value.trim();
  if (!s || (s[0] !== "{" && s[0] !== "[")) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

const STATUS_TEXT: Record<string, string> = { published: "Published", draft: "Draft", archived: "Archived", new: "New", contacted: "Contacted", visit_booked: "Visit booked", qualified: "Qualified", closed: "Closed", lost: "Lost" };

export function statusText(value: unknown): string {
  const s = String(value ?? "");
  return STATUS_TEXT[s] || s || "—";
}

export function formatBytes(value: unknown): string {
  const n = Number(value || 0);
  if (!n) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

export function displayCell(cfg: EntityCfg, row: Record<string, unknown>, column: string): string {
  const value = row?.[column];
  if (value == null || value === "") return "—";
  const field = fieldByName(cfg, column);
  if (field?.type === "checkbox" || column === "featured" || column === "enabled" || column === "indexable") {
    return value ? "Yes" : "No";
  }
  if (column === "price") {
    const n = Number(value);
    return n >= 100 ? `₹${(n / 100).toFixed(2)} Cr` : `₹${n} L`;
  }
  const parsed = tryJson(value);
  if (parsed) {
    if (Array.isArray(parsed)) return `${parsed.length} item${parsed.length === 1 ? "" : "s"}`;
    if (typeof parsed === "object") return "—";
  }
  const s = String(value);
  return s.length > 120 ? `${s.slice(0, 120)}…` : s;
}

/** Serialize a DB row value back into the textarea format used by the admin form. */
export function toFormValue(field: Field, value: unknown): string {
  if (value == null) return "";
  if (field.type === "checkbox") return value ? "1" : "";
  const parsed = tryJson(value);
  if (parsed == null) return String(value);
  if (field.type === "lines" && Array.isArray(parsed)) return (parsed as string[]).join("\n");
  if (field.type === "photos" && Array.isArray(parsed)) {
    return (parsed as (string | { src: string; w?: number; h?: number; alt?: string })[])
      .map((it) => (typeof it === "string" ? it : [it.src, it.w ?? "", it.h ?? "", it.alt ?? ""].join(" | ")))
      .join("\n");
  }
  if (field.type === "pairlines" && Array.isArray(parsed)) {
    return (parsed as { title: string; text: string }[]).map((r) => `${r.title} | ${r.text}`).join("\n");
  }
  if (field.type === "floorplans" && Array.isArray(parsed)) {
    return (parsed as { bhk: string; sqft: number; price?: number }[]).map((r) => [r.bhk, r.sqft, r.price ?? ""].join(" | ")).join("\n");
  }
  if (field.type === "nearby" && Array.isArray(parsed)) {
    return (parsed as { kind: string; name: string; km: number }[]).map((r) => [r.kind, r.name, r.km].join(" | ")).join("\n");
  }
  if (field.type === "faq" && Array.isArray(parsed)) {
    return (parsed as [string, string][]).map((r) => `${r[0]} | ${r[1]}`).join("\n");
  }
  if (field.type === "sections" && Array.isArray(parsed)) {
    return (parsed as { h: string; p: string[] }[]).map((s) => [`H: ${s.h}`, ...s.p].join("\n")).join("\n\n---\n");
  }
  return String(value);
}
