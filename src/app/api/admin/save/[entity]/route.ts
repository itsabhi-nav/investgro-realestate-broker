import { NextResponse } from "next/server";
import { getEntity, parseEntityForm, slugify, ValidationError, type EntityCfg } from "@/lib/admin-entities";
import { requireAdminApi, verifyCsrf } from "@/lib/auth";
import { qFirst, qRun } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { getLanding } from "@/lib/landing";
import { getLandingFor } from "@/lib/store";

export const dynamic = "force-dynamic";

function wantsJson(req: Request) {
  return (req.headers.get("accept") || "").includes("application/json");
}

function fail(req: Request, entity: string, code: string, status = 400) {
  if (wantsJson(req)) return NextResponse.json({ error: code }, { status });
  return NextResponse.redirect(new URL(`/admin/${entity}?error=${code}`, req.url), { status: 303 });
}

async function uniqueValue(cfg: EntityCfg, base: string): Promise<string> {
  const clean = slugify(base) || `item-${crypto.randomUUID().slice(0, 6)}`;
  let candidate = clean;
  let n = 1;
  while (await qFirst(`SELECT 1 AS x FROM ${cfg.table} WHERE ${cfg.pk} = ?`, [candidate])) {
    n += 1;
    candidate = `${clean}-${n}`;
  }
  return candidate;
}

export async function POST(req: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const session = await requireAdminApi(req);
  if (!session) {
    return wantsJson(req) ? NextResponse.json({ error: "unauthorized" }, { status: 401 }) : NextResponse.redirect(new URL("/admin/login", req.url), { status: 303 });
  }
  const cfg = getEntity(entity);
  if (!cfg || cfg.hidden) return fail(req, entity, "notfound", 404);
  if (cfg.readOnly) return fail(req, entity, "readonly", 403);

  const form = await req.formData().catch(() => null);
  if (!form) return fail(req, entity, "validation", 400);
  if (!(await verifyCsrf(req, form.get("_csrf")))) return fail(req, entity, "csrf", 403);

  let parsed: ReturnType<typeof parseEntityForm>;
  try {
    parsed = parseEntityForm(cfg, form);
  } catch (e) {
    if (e instanceof ValidationError) {
      console.warn("[admin/save] validation:", entity, e.message);
      return fail(req, entity, "validation", 400);
    }
    return fail(req, entity, "validation", 400);
  }
  const { data } = parsed;
  let isNew = parsed.isNew;
  let id = parsed.id;
  // Landing config rows are auto-created with each property; if the admin submits
  // the "new landing page" form for a property that already has one, update it instead.
  if (entity === "landing" && isNew && data.slug) {
    try {
      const existing = await qFirst(`SELECT slug FROM landing_configs WHERE slug = ?`, [String(data.slug)]);
      if (existing) { isNew = false; id = String(data.slug); }
    } catch { /* insert path will surface real errors */ }
  }

  if (isNew) {
    try {
      // Auto-generate pk where the registry asks for it.
      const fields = cfg.fields || [];
      if (cfg.pk === "id" && fields.some((f) => f.name === "id" && f.auto === "slug-from-name")) {
        id = await uniqueValue(cfg, String(data.name || ""));
        data.id = id;
      } else if (cfg.pk === "id" && cfg.autoId === "uuid") {
        id = crypto.randomUUID();
        data.id = id;
      } else if (cfg.pk === "slug") {
        // Slug is never typed by the user: for properties it is made from the name;
        // for landing configs it is the selected property's slug (one config per property).
        const wanted = slugify(String(data.slug || data.name || data.title || ""));
        if (!wanted) return fail(req, entity, "validation", 400);
        id = entity === "properties" ? await uniqueValue(cfg, wanted) : wanted;
        data.slug = id;
      } else {
        id = String(data[cfg.pk] ?? "");
        if (!id) return fail(req, entity, "validation", 400);
      }
      if (["properties", "cities", "builders"].includes(entity)) {
        const r = await qFirst<{ n: number }>(`SELECT COALESCE(MAX(ord), 0) + 10 AS n FROM ${cfg.table}`);
        data.ord = Number(r?.n ?? 10);
      }
      if (fields.some((f) => f.name === "date") && !data.date) data.date = new Date().toISOString().slice(0, 10);
    } catch (e) {
      const message = String(e instanceof Error ? e.message : e);
      if (message.includes("D1_NOT_CONFIGURED")) return fail(req, entity, "db", 503);
      console.warn("[admin/save] auto defaults failed:", entity, message);
      return fail(req, entity, "db", 500);
    }
  }

  // Properties: cover photo + gallery merge into the photos list (cover first),
  // and SEO title/description are generated automatically (never typed by the user).
  if (entity === "properties") {
    const coverRaw = typeof data.cover_photo === "string" ? data.cover_photo.trim() : "";
    const coverParts = coverRaw.split("|").map((s) => s.trim());
    const cover = coverRaw
      ? [coverParts.length >= 3 && /^\d+$/.test(coverParts[1] || "") && /^\d+$/.test(coverParts[2] || "")
          ? { src: coverParts[0], w: Number(coverParts[1]), h: Number(coverParts[2]), alt: coverParts.slice(3).join(" | ") }
          : coverRaw]
      : [];
    let gallery: unknown[] = [];
    try { gallery = JSON.parse(String(data.gallery || "[]")); } catch { gallery = []; }
    const seen = new Set<string>();
    const merged: unknown[] = [];
    for (const it of [...cover, ...gallery]) {
      const key = typeof it === "string" ? it : ((it as { src?: string })?.src || "");
      if (!key || seen.has(key)) continue;
      seen.add(key);
      merged.push(it);
    }
    data.photos = JSON.stringify(merged);
    delete data.cover_photo;
    delete data.gallery;
    const locality = String(data.locality || "").trim();
    const city = String(data.city || "").trim();
    const where = [locality, city].filter(Boolean).join(", ");
    data.seo_title = `${String(data.name || "")}${where ? `, ${where}` : ""}`.trim();
    data.seo_description = `${String(data.name || "")} by ${String(data.builder || "")}${where ? ` in ${where}` : ""}. ${String(data.blurb || "")}`.trim().slice(0, 320);
    // Exact map pin: keep only when BOTH lat/lng are present and in range, else NULL (auto text search).
    const mLat = data.map_lat == null ? null : Number(data.map_lat);
    const mLng = data.map_lng == null ? null : Number(data.map_lng);
    const coordsOk = mLat != null && mLng != null && Number.isFinite(mLat) && Number.isFinite(mLng) && mLat >= -90 && mLat <= 90 && mLng >= -180 && mLng <= 180;
    data.map_lat = coordsOk ? mLat : null;
    data.map_lng = coordsOk ? mLng : null;
  }

  // Landing Pages (Option B): the edit form is prefilled with the effective (derived)
  // values so the admin sees what the live page renders. Only actually-changed fields
  // should persist as overrides; a submitted value equal to the derived/auto value is
  // stored as NULL so it stays "auto" (and tracks future property changes).
  if (entity === "landing" && id) {
    try {
      const slug = String(id);
      const base = getLanding(slug)?.c;
      const lg = base ? null : await getLandingFor(slug);
      const derived = base ?? (lg ? {
        badge: "", headline: lg.l.name, sub: lg.l.blurb,
        ctaLabel: "Get price and floor plans", formTitle: "Get the price list", formText: "",
        highlights: [] as { title: string; text: string }[], trust: [] as string[],
        why: [] as { title: string; text: string }[], steps: [] as { title: string; text: string }[],
        faq: [] as (readonly [string, string])[],
      } : null);
      if (derived) {
        const pairs = (rows: { title: string; text: string }[]) => rows.length ? JSON.stringify(rows.map((r) => ({ title: r.title, text: r.text }))) : null;
        const derivedVals: Record<string, unknown> = {
          badge: derived.badge || null,
          headline: derived.headline || null,
          sub: derived.sub || null,
          cta_label: derived.ctaLabel || null,
          form_title: derived.formTitle || null,
          form_text: derived.formText || null,
          highlights: pairs(derived.highlights),
          trust: JSON.stringify(derived.trust),
          why: pairs(derived.why),
          steps: pairs(derived.steps),
          faq: derived.faq.length ? JSON.stringify(derived.faq.map(([q, a]) => [q, a])) : null,
        };
        const same = (a: unknown, b: unknown) => {
          const norm = (v: unknown) => (v == null || v === "" || v === "[]" ? null : v);
          const na = norm(a); const nb = norm(b);
          if (na === nb) return true;
          if (typeof na === "string" && typeof nb === "string") {
            try { return JSON.stringify(JSON.parse(na)) === JSON.stringify(JSON.parse(nb)); } catch { return false; }
          }
          return false;
        };
        for (const [field, derivedVal] of Object.entries(derivedVals)) {
          if (Object.prototype.hasOwnProperty.call(data, field) && same(data[field], derivedVal)) {
            data[field] = null; // equals auto text -> keep NULL (auto), don't persist as override
          }
        }
      }
    } catch { /* keep submitted values as-is */ }
  }

  const cols: string[] = [];
  const vals: unknown[] = [];
  for (const f of cfg.fields || []) {
    if (f.name === cfg.pk && isNew) continue; // pk inserted separately below
    if (f.uiOnly) continue;
    if (f.createOnly && !isNew) continue;
    if (!isNew && f.name === "ord" && data[f.name] == null) continue; // blank order = keep existing position
    if (!Object.prototype.hasOwnProperty.call(data, f.name)) continue;
    cols.push(f.name);
    vals.push(data[f.name]);
  }

  if (entity === "properties") {
    for (const seoCol of ["seo_title", "seo_description"]) {
      if (!cols.includes(seoCol)) { cols.push(seoCol); vals.push(data[seoCol] ?? null); }
    }
    if (!cols.includes("photos")) { cols.push("photos"); vals.push(data.photos ?? "[]"); }
  }
  if (isNew && ["properties", "cities", "builders"].includes(entity) && !cols.includes("ord")) {
    cols.push("ord");
    vals.push(data.ord ?? 0);
  }

  try {
    if (isNew) {
      const allCols = [cfg.pk, ...cols];
      const allVals = [id, ...vals];
      await qRun(`INSERT INTO ${cfg.table} (${allCols.join(", ")}) VALUES (${allCols.map(() => "?").join(", ")})`, allVals);
      // New property -> default landing config row so it shows in Landing Pages.
      if (entity === "properties") {
        await qRun("INSERT OR IGNORE INTO landing_configs (slug, enabled, indexable) VALUES (?, 1, 0)", [id]).catch(() => {});
      }
    } else {
      const setParts = cols.map((c) => `${c} = ?`);
      if (cfg.timestamps) setParts.push("updated_at = datetime('now')");
      if (!setParts.length) return fail(req, entity, "validation", 400);
      await qRun(`UPDATE ${cfg.table} SET ${setParts.join(", ")} WHERE ${cfg.pk} = ?`, [...vals, id]);
    }
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    if (message.includes("D1_NOT_CONFIGURED")) return fail(req, entity, "db", 503);
    if (/UNIQUE constraint failed/i.test(message)) return fail(req, entity, "duplicate", 400);
    console.warn("[admin/save] failed:", entity, message);
    return fail(req, entity, "db", 500);
  }

  await logAudit({ admin: session.sub, action: isNew ? "create" : "update", entity, entityId: id, diff: { fields: cols } });

  if (wantsJson(req)) return NextResponse.json({ ok: true, id, created: isNew, url: entity === "landing" ? `/lp/${id}` : undefined });
  if (entity === "landing") return NextResponse.redirect(new URL(`/admin/landing?saved=1&savedUrl=${encodeURIComponent(`/lp/${id}`)}`, req.url), { status: 303 });
  return NextResponse.redirect(new URL(`/admin/${entity}?saved=1`, req.url), { status: 303 });
}
