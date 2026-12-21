import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageAdmin } from "@/lib/admin-guard";
import { DELETE_BLOCKED, displayCell, fieldByName, formatBytes, getEntity, statusText } from "@/lib/admin-entities";
import { dbReady, qAll } from "@/lib/db";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { UploadWidget } from "@/components/admin/UploadWidget";

export const dynamic = "force-dynamic";

const ERROR_MESSAGES: Record<string, string> = {
  validation: "Please check the required fields and try again.",
  duplicate: "A similar item already exists. Change the name a little and save again.",
  db: "The database could not complete this. Please try again.",
  readonly: "This section is read-only.",
  csrf: "Security check failed. Reload the page and try again.",
  notfound: "This item no longer exists.",
  r2: "File storage is not ready, so uploads are disabled.",
  upload: "The file could not be uploaded. Check the type and size.",
};

function when(value: unknown): string {
  if (!value) return "—";
  const d = new Date(String(value).replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
}

function Cell({ cfg, row, column, csrf }: { cfg: NonNullable<ReturnType<typeof getEntity>>; row: Record<string, unknown>; column: string; csrf: string }) {
  if (cfg.table === "properties" && column === "name") {
    const featured = !!row.featured;
    return (
      <span className="admin-row">
        <form action="/api/admin/quick" method="post" style={{ display: "inline" }}>
          <input type="hidden" name="_csrf" value={csrf} />
          <input type="hidden" name="entity" value="properties" />
          <input type="hidden" name="_id" value={String(row.slug || "")} />
          <input type="hidden" name="action" value="toggle-featured" />
          <button type="submit" className={`admin-star${featured ? " is-on" : ""}`} title={featured ? "Featured on homepage — click to remove" : "Click star to show on homepage"} aria-label="Toggle featured">
            {featured ? "★" : "☆"}
          </button>
        </form>
        <span>{String(row.name || "—")}</span>
      </span>
    );
  }
  if (cfg.table === "landing_configs" && column === "slug") {
    const slug = String(row.slug || "");
    return <a href={`/lp/${slug}`} target="_blank" rel="noreferrer">{slug} ↗</a>;
  }
  if (cfg.table === "leads" && column === "phone" && row.phone) {
    const digits = String(row.phone).replace(/\D/g, "");
    const wa = digits ? `https://wa.me/${digits.startsWith("91") ? digits : `91${digits}`}?text=${encodeURIComponent(`Hello ${String(row.name || "")}, regarding your enquiry${row.property ? ` for ${String(row.property)}` : ""}`)}` : "";
    return (
      <span className="admin-row">
        <a href={`tel:${String(row.phone).replace(/[^\d+]/g, "")}`}>{String(row.phone)}</a>
        {wa ? <a className="admin-btn admin-btn--small" href={wa} target="_blank" rel="noreferrer">WhatsApp</a> : null}
      </span>
    );
  }
  if (column === "created_at" || column === "updated_at") return <>{when(row[column])}</>;
  if (column === "bytes") return <>{formatBytes(row[column])}</>;
  if (column === "status") {
    const v = String(row.status || "");
    const cls = v === "published" || v === "closed" ? "admin-badge--ok" : v === "new" ? "admin-badge--warn" : "admin-badge--draft";
    return <span className={`admin-badge ${cls}`}>{statusText(v)}</span>;
  }
  if (column === "filename") return <>{String(row.filename || "—")}</>;
  if (column === "phone" && row.phone) return <a href={`tel:${String(row.phone).replace(/[^\d+]/g, "")}`}>{String(row.phone)}</a>;
  if (fieldByName(cfg, column)?.type === "photos" || column === "photos") {
    let label = "—";
    try {
      const arr = JSON.parse(String(row[column] || "[]"));
      label = Array.isArray(arr) ? `${arr.length} photos` : "—";
    } catch { label = "—"; }
    return <>{label}</>;
  }
  return <>{displayCell(cfg, row, column)}</>;
}

export default async function EntityList({
  params,
  searchParams,
}: {
  params: Promise<{ entity: string }>;
  searchParams: Promise<{ q?: string; status?: string; saved?: string; savedUrl?: string; deleted?: string; error?: string }>;
}) {
  const { entity } = await params;
  const sp = await searchParams;
  const { csrf } = await requirePageAdmin();
  if (entity === "login") notFound();
  const cfg = getEntity(entity);
  if (!cfg || cfg.hidden) notFound();

  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  let rows: Record<string, unknown>[] = [];
  let dbError = false;
  if (await dbReady()) {
    try {
      const where: string[] = [];
      const bind: unknown[] = [];
      const statusFilter = typeof sp.status === "string" ? sp.status : "";
      if (statusFilter && (cfg.fields || []).some((f) => f.name === "status")) {
        where.push("status = ?");
        bind.push(statusFilter);
      }
      if (q && cfg.search?.length) {
        where.push(`(${cfg.search.map((c) => `${c} LIKE ?`).join(" OR ")})`);
        for (let i = 0; i < cfg.search.length; i++) bind.push(`%${q}%`);
      }
      const order = cfg.order ? ` ORDER BY ${cfg.order}` : "";
      rows = await qAll(`SELECT * FROM ${cfg.table}${where.length ? ` WHERE ${where[0]}` : ""}${order} LIMIT 500`, bind);
    } catch {
      dbError = true;
    }
  } else {
    dbError = true;
  }

  return (
    <>
      <div className="admin-head">
        <div>
          <h1 style={{ textTransform: "capitalize" }}>{cfg.label}</h1>
          <p>{rows.length} item{rows.length === 1 ? "" : "s"}{q ? ` matching “${q}”` : ""}</p>
        </div>
        <div className="admin-actions">
          {(entity === "leads" || entity === "properties") ? (
            <a className="admin-btn" href={`/api/admin/export/${entity}`}>Download Excel (CSV)</a>
          ) : null}
          {!cfg.readOnly ? (
            <Link className="admin-btn admin-btn--primary" href={`/admin/${entity}/new`}>+ {cfg.newLabel || "New"}</Link>
          ) : null}
        </div>
      </div>

      {sp.saved ? <div className="admin-flash admin-flash--ok">Saved ✓ The website is updated.</div> : null}
      {sp.savedUrl ? (
        <div className="admin-flash admin-flash--ok">
          Landing page live ✓ Your ad link is: <a href={sp.savedUrl} target="_blank" rel="noreferrer"><strong>{sp.savedUrl}</strong></a>{" "}
          <span className="admin-muted">(use this link in Meta / Google ads)</span>
        </div>
      ) : null}
      {entity === "leads" ? (
        <p className="admin-row" style={{ marginBottom: 12 }}>
          {(["", "new", "contacted", "visit_booked", "qualified", "closed", "lost"] as const).map((s) => (
            <a key={s || "all"} className="admin-btn admin-btn--small" href={s ? `/admin/leads?status=${s}` : "/admin/leads"}>{s ? s.replace(/_/g, " ") : "All leads"}</a>
          ))}
          <span className="admin-muted">Tip: open a lead to update status, assign it and add follow-up notes. Website forms save here automatically before WhatsApp opens.</span>
        </p>
      ) : null}
      {sp.deleted ? <div className="admin-flash admin-flash--ok">Deleted ✓</div> : null}
      {sp.error ? <div className="admin-flash admin-flash--error">{ERROR_MESSAGES[sp.error] || "Something went wrong. Please try again."}</div> : null}
      {dbError ? <div className="admin-flash admin-flash--error">Database is not connected yet. Run the setup (schema + seed) — see README.admin.md.</div> : null}

      {entity === "media" && !cfg.readOnly ? null : null}
      {entity === "media" ? (
        <section className="admin-card" style={{ marginBottom: 16 }}>
          <h2 style={{ marginTop: 0 }}>Upload a photo or PDF</h2>
          <p className="admin-muted">Uploaded files go to photo storage and can be used in properties (paste the URL it gives you) or the city photo.</p>
          <form action="/api/admin/upload" method="post" encType="multipart/form-data">
            <input type="hidden" name="_csrf" value={csrf} />
            <p className="admin-row">
              <input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,application/pdf" required />{" "}
              <button className="admin-btn admin-btn--primary" type="submit">Upload</button>
            </p>
          </form>
          <p className="admin-muted">After uploading, open the Media Library row to copy its URL.</p>
          <UploadWidget targetId="__media_url_out" csrf={csrf} mode="replace" />
          <p><input id="__media_url_out" className="admin-input" type="text" placeholder="Uploaded file URL will appear here" readOnly /></p>
        </section>
      ) : null}

      <form className="admin-search" method="get">
        <input name="q" type="search" placeholder={`Search ${cfg.label.toLowerCase()}…`} defaultValue={q} />
        <button className="admin-btn" type="submit">Search</button>
        {q ? <Link className="admin-btn" href={`/admin/${entity}`}>Clear</Link> : null}
      </form>

      {rows.length ? (
        <div className="admin-tablewrap">
          <table className="admin-table">
            <thead>
              <tr>
                {cfg.list.map((c) => (
                  <th key={c}>{fieldByName(cfg, c)?.label || c.replace(/_/g, " ")}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const id = String(row[cfg.pk] ?? "");
                return (
                  <tr key={id}>
                    {cfg.list.map((c) => (
                      <td key={c}>
                        <Cell cfg={cfg} row={row} column={c} csrf={csrf} />
                      </td>
                    ))}
                    <td>
                      <span className="admin-row">
                        {["properties", "cities", "builders"].includes(entity) ? (
                          <>
                            <form action="/api/admin/quick" method="post" style={{ display: "inline" }}>
                              <input type="hidden" name="_csrf" value={csrf} />
                              <input type="hidden" name="entity" value={entity} />
                              <input type="hidden" name="_id" value={id} />
                              <input type="hidden" name="action" value="move-up" />
                              <button type="submit" className="admin-btn admin-btn--small" title="Move up" aria-label="Move up">↑</button>
                            </form>
                            <form action="/api/admin/quick" method="post" style={{ display: "inline" }}>
                              <input type="hidden" name="_csrf" value={csrf} />
                              <input type="hidden" name="entity" value={entity} />
                              <input type="hidden" name="_id" value={id} />
                              <input type="hidden" name="action" value="move-down" />
                              <button type="submit" className="admin-btn admin-btn--small" title="Move down" aria-label="Move down">↓</button>
                            </form>
                          </>
                        ) : null}
                        {!cfg.readOnly || entity === "leads" ? <Link className="admin-btn admin-btn--small" href={`/admin/${entity}/${encodeURIComponent(id)}`}>Edit</Link> : null}
                        {!DELETE_BLOCKED.has(entity) && entity !== "media" ? <DeleteForm action={`/api/admin/delete/${entity}`} csrf={csrf} id={id} /> : null}
                        {entity === "media" && row.url ? (
                          <span className="admin-row">
                            <a className="admin-btn admin-btn--small" href={String(row.url)} target="_blank" rel="noreferrer">Open</a>
                            <code style={{ fontSize: 12 }}>{String(row.url)}</code>
                          </span>
                        ) : null}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="admin-empty">Nothing here yet.</p>
      )}
    </>
  );
}
