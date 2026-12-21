import Link from "next/link";
import { requirePageAdmin } from "@/lib/admin-guard";
import { dbReady, qAll, qFirst } from "@/lib/db";

export const dynamic = "force-dynamic";

function when(value: unknown): string {
  const d = new Date(String(value).replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
}

export default async function Dashboard() {
  await requirePageAdmin();
  let counts: Record<string, unknown> | null = null;
  let recent: Record<string, unknown>[] = [];
  let error = false;
  if (await dbReady()) {
    try {
      counts = await qFirst(
        `SELECT
           (SELECT COUNT(*) FROM leads WHERE status='new') AS new_leads,
           (SELECT COUNT(*) FROM leads WHERE date(created_at)=date('now')) AS leads_today,
           (SELECT COUNT(*) FROM leads WHERE kind='visit' AND visit_date>=date('now')) AS visits_upcoming,
           (SELECT COUNT(*) FROM properties WHERE status='published') AS published_props,
           (SELECT COUNT(*) FROM properties WHERE status='draft') AS draft_props,
           (SELECT COUNT(*) FROM properties WHERE featured=1 AND status='published') AS featured_props`
      );
      recent = await qAll("SELECT id, name, phone, property, kind, status, created_at FROM leads ORDER BY created_at DESC LIMIT 5");
    } catch {
      error = true;
    }
  } else {
    error = true;
  }
  return (
    <>
      <div className="admin-head">
        <div>
          <span className="admin-eyebrow">Investgro</span>
          <h1>Dashboard</h1>
          <p>Your leads and properties at a glance.</p>
        </div>
        <div className="admin-actions">
          <Link className="admin-btn admin-btn--primary" href="/admin/properties/new">+ New property</Link>
          <Link className="admin-btn" href="/admin/leads">View leads</Link>
        </div>
      </div>
      {error ? <div className="admin-flash admin-flash--error">Dashboard information is unavailable. The database may not be set up yet — the website still works with its built-in content.</div> : null}
      {counts ? (
        <div className="admin-metrics">
          <Link href="/admin/leads?status=new" className="admin-metric"><span>New leads waiting</span><strong>{Number(counts.new_leads)}</strong><small>Follow up →</small></Link>
          <Link href="/admin/leads" className="admin-metric"><span>Leads today</span><strong>{Number(counts.leads_today)}</strong><small>View all →</small></Link>
          <Link href="/admin/leads?kind=visit" className="admin-metric"><span>Upcoming site visits</span><strong>{Number(counts.visits_upcoming)}</strong><small>See visits →</small></Link>
          <Link href="/admin/properties" className="admin-metric"><span>Live properties</span><strong>{Number(counts.published_props)}</strong><small>{Number(counts.draft_props)} drafts · {Number(counts.featured_props)} featured →</small></Link>
        </div>
      ) : null}
      <section className="admin-card">
        <h2 style={{ marginTop: 0 }}>Latest leads</h2>
        {recent.length ? (
          <div className="admin-tablewrap" style={{ border: 0 }}>
            <table className="admin-table">
              <thead><tr><th>When</th><th>Name</th><th>Phone</th><th>Property</th><th>Type</th><th>Status</th></tr></thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={String(r.id)}>
                    <td>{when(r.created_at)}</td>
                    <td><Link href={`/admin/leads/${r.id}`}>{String(r.name || "—")}</Link></td>
                    <td>{String(r.phone || "—")}</td>
                    <td>{String(r.property || "—")}</td>
                    <td>{String(r.kind || "—")}</td>
                    <td><span className={`admin-badge ${r.status === "new" ? "admin-badge--warn" : "admin-badge--ok"}`}>{String(r.status || "—")}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-empty">No leads yet. Enquiries from the website will appear here.</p>
        )}
      </section>
    </>
  );
}
