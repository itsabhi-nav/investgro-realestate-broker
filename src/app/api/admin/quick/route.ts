import { NextResponse } from "next/server";
import { getEntity } from "@/lib/admin-entities";
import { requireAdminApi, verifyCsrf } from "@/lib/auth";
import { qAll, qRun } from "@/lib/db";
import { logAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

// Quick list-page actions: toggle featured (star) and move up/down (ordering).
// POST form fields: _csrf, _id, action = toggle-featured | move-up | move-down, entity in URL segment handling below via form field "entity".
export async function POST(req: Request) {
  const session = await requireAdminApi(req);
  if (!session) return NextResponse.redirect(new URL("/admin/login", req.url), { status: 303 });
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "validation" }, { status: 400 });
  if (!(await verifyCsrf(req, form.get("_csrf")))) return NextResponse.json({ error: "csrf" }, { status: 403 });

  const entity = String(form.get("entity") || "");
  const id = String(form.get("_id") || "").trim();
  const action = String(form.get("action") || "");
  const cfg = getEntity(entity);
  if (!cfg || !id || !["toggle-featured", "move-up", "move-down"].includes(action)) {
    return NextResponse.json({ error: "validation" }, { status: 400 });
  }

  try {
    if (action === "toggle-featured") {
      if (entity !== "properties") return NextResponse.json({ error: "validation" }, { status: 400 });
      await qRun("UPDATE properties SET featured = 1 - featured, updated_at = datetime('now') WHERE slug = ?", [id]);
    } else {
      // Reorder: fetch ordered ids, swap with neighbour, rewrite ord as 10,20,30...
      const orderCol = cfg.order ? ` ORDER BY ${cfg.order}` : ` ORDER BY ${cfg.pk} ASC`;
      const rows = await qAll<Record<string, unknown>>(`SELECT ${cfg.pk} AS pk FROM ${cfg.table}${orderCol}`);
      const ids = rows.map((r) => String(r.pk));
      const idx = ids.indexOf(id);
      if (idx < 0) return NextResponse.json({ error: "notfound" }, { status: 404 });
      const swapWith = action === "move-up" ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= ids.length) {
        return NextResponse.redirect(new URL(`/admin/${entity}?saved=1`, req.url), { status: 303 });
      }
      [ids[idx], ids[swapWith]] = [ids[swapWith], ids[idx]];
      for (let i = 0; i < ids.length; i++) {
        await qRun(`UPDATE ${cfg.table} SET ord = ? WHERE ${cfg.pk} = ?`, [(i + 1) * 10, ids[i]]);
      }
    }
  } catch (e) {
    console.warn("[admin/quick] failed:", entity, e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "db" }, { status: 500 });
  }

  await logAudit({ admin: session.sub, action, entity, entityId: id });
  const wantsJson = (req.headers.get("accept") || "").includes("application/json");
  if (wantsJson) return NextResponse.json({ ok: true });
  return NextResponse.redirect(new URL(`/admin/${entity}?saved=1`, req.url), { status: 303 });
}
