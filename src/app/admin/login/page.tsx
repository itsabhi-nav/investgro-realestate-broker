import Link from "next/link";
import Image from "next/image";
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
    <main className="investgro-login">
      <div className="investgro-login__card">
        <div className="investgro-login__intro">
          <div className="investgro-login__brand">
            <Image src="/investgro-logo.webp" alt="Investgro" width={700} height={405} priority />
          </div>
          <div className="investgro-login__intro-copy">
            <span>INVESTGRO ADMIN</span>
            <h2>Manage your website<br />in one place.</h2>
            <p>Update property listings and keep track of enquiries from your admin panel.</p>
            <div className="investgro-login__features">
              <div><span aria-hidden="true">01</span><p><strong>Properties</strong><small>Add and update your listings</small></p></div>
              <div><span aria-hidden="true">02</span><p><strong>Enquiries</strong><small>Review leads and follow-ups</small></p></div>
              <div><span aria-hidden="true">03</span><p><strong>Website settings</strong><small>Manage your business details</small></p></div>
            </div>
          </div>
          <p className="investgro-login__intro-footer">INVESTGRO ADMIN PANEL</p>
        </div>
        <div className="investgro-login__panel">
        <div className="investgro-login__mobile-brand">
          <Image src="/investgro-logo.webp" alt="Investgro" width={700} height={405} priority />
        </div>
        <div className="investgro-login__heading">
          <h1>Admin login</h1>
          <p>Sign in to manage your properties and enquiries.</p>
        </div>
        {message ? <p role="alert" className="investgro-login__message investgro-login__message--error">{message}</p> : null}
        {!configured ? <p className="investgro-login__message">Admin login is not configured. Please contact the site administrator.</p> : null}
        <form action="/api/admin/login" method="post" className="investgro-login__form">
          <label htmlFor="login-username">Username</label>
          <input id="login-username" name="username" autoComplete="username" required />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required />
          <button type="submit">Sign in</button>
        </form>
        <div className="investgro-login__help"><strong>Having trouble signing in?</strong><span>Contact your website administrator for help.</span></div>
        <div className="investgro-login__footer">
          <Link href="/">← Back to website</Link>
        </div>
        </div>
      </div>
      <p className="investgro-login__copyright">© {new Date().getFullYear()} Investgro</p>
    </main>
  );
}
