import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, readCookieFromHeader, verifySessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin login", robots: { index: false, follow: false } };

const MESSAGES: Record<string, string> = {
  "1": "Incorrect username or password.",
  rate: "Too many login attempts. Please try again in 15 minutes.",
  config: "Admin login is not configured. Please contact the site administrator.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  const h = await headers();
  const session = await verifySessionToken(readCookieFromHeader(h.get("cookie")));
  if (session) redirect("/admin");
  const message = sp.error ? MESSAGES[sp.error] || "Login failed." : null;
  const configured = adminConfigured();

  return (
    <main className="admin-login">
      <p style={{ margin: "0 0 8px", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6862" }}>Investgro Admin</p>
      <h1 style={{ margin: "0 0 18px", fontSize: 28 }}>Log in</h1>
      {message ? (
        <p role="alert" style={{ background: "#fbeaea", border: "1px solid #efc9c9", padding: "10px 12px", borderRadius: 8, fontSize: 14 }}>{message}</p>
      ) : null}
      {!configured ? (
        <p style={{ background: "#fff6df", border: "1px solid #ecd9a3", padding: "10px 12px", borderRadius: 8, fontSize: 13, lineHeight: 1.5 }}>
          Setup needed: set <code>ADMIN_PASSWORD_HASH</code> (preferred) or <code>ADMIN_PASSWORD</code>, plus <code>SESSION_SECRET</code>, in the server environment.
        </p>
      ) : null}
      <form action="/api/admin/login" method="post">
        <label>
          Username
          <input name="username" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button type="submit">Log in</button>
      </form>
      <p style={{ marginTop: 22, fontSize: 13 }}>
        <Link href="/" style={{ color: "#14302a" }}>
          ← Back to site
        </Link>
      </p>
    </main>
  );
}
