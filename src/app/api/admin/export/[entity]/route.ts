import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { qAll } from "@/lib/db";
import { getEntity } from "@/lib/admin-entities";

export const dynamic = "force-dynamic";

const EXPORTS: Record<string, { table: string; order: string; columns: string[] }> = {
  leads: {
    table: "leads",
    order: "created_at DESC",
    columns: ["created_at", "status", "kind", "name", "phone", "email", "property", "purpose", "timeline", "visit_date", "visit_time", "visit_mode", "message", "source", "assignee", "follow_up_date", "notes"],
  },
  properties: {
    table: "properties",
    order: "ord ASC",
    columns: ["slug", "status", "name", "builder", "city", "locality", "type", "featured", "price", "price_max", "bhk", "possession", "rera", "construction_status"],
  },
};

// Prevent spreadsheet formula injection and escape CSV.
function csvCell(value: unknown): string {
  let s = value == null ? "" : String(value);
  s = s.replace(/\0/g, "");
  if (/^[\s\u0000-\u001f]*[=+\-@\t\r\n]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request, { params }: { params: Promise<{ entity: string }> }) {
  const session = await requireAdminApi(req);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { entity } = await params;
  const spec = EXPORTS[entity] || (getEntity(entity) ? { table: getEntity(entity)!.table, order: getEntity(entity)!.order || "rowid ASC", columns: getEntity(entity)!.list } : null);
  if (!spec) return NextResponse.json({ error: "unknown export" }, { status: 404 });

  let rows: Record<string, unknown>[];
  try {
    rows = await qAll(`SELECT ${spec.columns.join(", ")} FROM ${spec.table} ORDER BY ${spec.order}`);
  } catch {
    return NextResponse.json({ error: "database error" }, { status: 503 });
  }
  const lines = [spec.columns.map(csvCell).join(",")];
  for (const row of rows) lines.push(spec.columns.map((c) => csvCell(row[c])).join(","));
  const body = `﻿${lines.join("\r\n")}\r\n`;
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="investgro-${entity}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
