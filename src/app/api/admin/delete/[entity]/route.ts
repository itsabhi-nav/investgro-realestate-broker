import { NextResponse } from "next/server";
import { DELETE_BLOCKED, getEntity } from "@/lib/admin-entities";
import { requireAdminApi, verifyCsrf } from "@/lib/auth";
import { qFirst, qRun } from "@/lib/db";
import { logAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

function wantsJson(req: Request) {
  return (req.headers.get("accept") || "").includes("application/json");
}

function fail(req: Request, entity: string, code: string, status = 400) {
  if (wantsJson(req)) return NextResponse.json({ error: code }, { status });
  return NextResponse.redirect(new URL(`/admin/${entity}?error=${code}`, req.url), { status: 303 });
}

export async function POST(req: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const session = await requireAdminApi(req);
  if (!session) {
    return wantsJson(req) ? NextResponse.json({ error: "unauthorized" }, { status: 401 }) : NextResponse.redirect(new URL("/admin/login", req.url), { status: 303 });
  }
  const cfg = getEntity(entity);
  if (!cfg) return fail(req, entity, "notfound", 404);
  if (DELETE_BLOCKED.has(entity)) return fail(req, entity, "readonly", 403);

  const form = await req.formData().catch(() => null);
  if (!form) return fail(req, entity, "validation", 400);
  if (!(await verifyCsrf(req, form.get("_csrf")))) return fail(req, entity, "csrf", 403);

  const id = String(form.get("_id") || "").trim();
  if (!id) return fail(req, entity, "validation", 400);

  let row: Record<string, unknown> | null = null;
  try {
    row = await qFirst(`SELECT * FROM ${cfg.table} WHERE ${cfg.pk} = ?`, [id]);
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    return fail(req, entity, "db", message.includes("D1_NOT_CONFIGURED") ? 503 : 500);
  }
  if (!row) return fail(req, entity, "notfound", 404);

  try {
    await qRun(`DELETE FROM ${cfg.table} WHERE ${cfg.pk} = ?`, [id]);
    if (entity === "properties") await qRun("DELETE FROM landing_configs WHERE slug = ?", [id]).catch(() => {});
  } catch (e) {
    const message = String(e instanceof Error ? e.message : e);
    if (message.includes("D1_NOT_CONFIGURED")) return fail(req, entity, "db", 503);
    console.warn("[admin/delete] failed:", entity, message);
    return fail(req, entity, "db", 500);
  }

  await logAudit({ admin: session.sub, action: "delete", entity, entityId: id });
  if (wantsJson(req)) return NextResponse.json({ ok: true, id });
  return NextResponse.redirect(new URL(`/admin/${entity}?deleted=1`, req.url), { status: 303 });
}
