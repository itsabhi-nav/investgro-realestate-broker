// Page-level auth guard for the admin route group (Next 16: headers()/cookies() are async).
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken, readCookieFromHeader, csrfForToken, type SessionPayload } from "./auth";

export interface PageAuth {
  session: SessionPayload;
  token: string;
  csrf: string;
}

export async function getPageAuth(): Promise<PageAuth | null> {
  const h = await headers();
  const token = readCookieFromHeader(h.get("cookie"));
  const session = await verifySessionToken(token);
  if (!session || !token) return null;
  return { session, token, csrf: await csrfForToken(token) };
}

export async function requirePageAdmin(): Promise<PageAuth> {
  const auth = await getPageAuth();
  if (!auth) redirect("/admin/login");
  return auth;
}
