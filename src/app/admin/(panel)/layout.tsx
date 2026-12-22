import { AdminNavigation } from "@/components/admin/AdminNavigation";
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
      <AdminNavigation username={session.sub} csrf={csrf} items={[
        { href: "/admin", label: "Dashboard" },
        ...entities.map((e) => ({ href: `/admin/${e.key}`, label: e.label })),
        ...EXTRA_LINKS.map(([href, label]) => ({ href, label })),
      ]} />
      <div className="admin-main">{children}</div>
    </div>
  );
}
