import Link from "next/link";
import { requirePageAdmin } from "@/lib/admin-guard";
import { entityList } from "@/lib/admin-entities";

export const dynamic = "force-dynamic";

const EXTRA_LINKS: [string, string][] = [
  ["/admin/site", "Site Settings"],
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { session, csrf } = await requirePageAdmin();
  const entities = entityList();
  return (
    <div className="admin-shell">
      <nav className="admin-nav" aria-label="Admin">
        <div className="admin-brand">
          INVESTGRO
          <small>Admin panel · {session.sub}</small>
        </div>
        <Link href="/admin">Dashboard</Link>
        {entities.map((e) => (
          <Link key={e.key} href={`/admin/${e.key}`}>
            {e.label}
          </Link>
        ))}
        {EXTRA_LINKS.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
        <form action="/api/admin/logout" method="post">
          <input type="hidden" name="_csrf" value={csrf} />
          <button type="submit">Log out</button>
        </form>
      </nav>
      <div className="admin-main">{children}</div>
    </div>
  );
}
