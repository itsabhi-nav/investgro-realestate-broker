// Secure admin auth for Cloudflare Workers (WebCrypto only, same pattern as Samvad).
// Single env-based admin for v1.
// Env (server-only): ADMIN_USERNAME (default "admin"), ADMIN_PASSWORD_HASH (pbkdf2$...),
// ADMIN_PASSWORD (bootstrap fallback), SESSION_SECRET (32+ chars), COOKIE_INSECURE=1 (local only).

import { getDB } from "./cf";

export const COOKIE_NAME = "admin_session";
export const SESSION_TTL = 60 * 60 * 24 * 7; // 7 days

const enc = new TextEncoder();
const dec = new TextDecoder();

function env(name: string, fallback = ""): string {
  const v = globalThis.process?.env?.[name];
  return v == null ? fallback : String(v);
}

function sessionSecret(): string {
  const s = env("SESSION_SECRET");
  if (!s || s.length < 32) throw new Error("SESSION_SECRET_NOT_CONFIGURED");
  return s;
}

export function adminConfigured(): boolean {
  return !!(env("ADMIN_PASSWORD_HASH") || env("ADMIN_PASSWORD")) && env("SESSION_SECRET").length >= 32;
}

export function adminUsername(): string {
  return env("ADMIN_USERNAME", "admin");
}

function bytesToB64(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}

function b64ToBytes(b64: string): Uint8Array {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

function b64urlEncode(text: string): string {
  return bytesToB64(enc.encode(text)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlDecode(text: string): string {
  const pad = text.length % 4 ? "=".repeat(4 - (text.length % 4)) : "";
  return dec.decode(b64ToBytes(text.replace(/-/g, "+").replace(/_/g, "/") + pad));
}

export function timingSafeEqual(a: unknown, b: unknown): boolean {
  const x = String(a ?? "");
  const y = String(b ?? "");
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

async function hmacHex(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// 100k iterations: Cloudflare Workers caps PBKDF2 deriveBits at 100,000 (see scripts/hash-password.mjs).
async function pbkdf2(password: string, salt: Uint8Array, iterations = 100000): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt as BufferSource, iterations, hash: "SHA-256" }, key, 256);
  return new Uint8Array(bits);
}

export async function hashPassword(password: string, iterations = 210000): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, iterations);
  return `pbkdf2$${iterations}$${bytesToB64(salt)}$${bytesToB64(hash)}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (!stored) return false;
  if (!stored.startsWith("pbkdf2$")) return timingSafeEqual(password, stored); // bootstrap plaintext only
  const parts = stored.split("$");
  if (parts.length !== 4) return false;
  const iterations = Number(parts[1]);
  if (!Number.isFinite(iterations) || iterations < 10000) return false;
  try {
    const salt = b64ToBytes(parts[2]);
    const expected = parts[3];
    const actual = bytesToB64(await pbkdf2(password, salt, iterations));
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

export async function checkCredentials(username: string, password: string): Promise<boolean> {
  // Always run the password check so response timing does not reveal whether the username was correct.
  const userOk = timingSafeEqual(username, adminUsername());
  const hash = env("ADMIN_PASSWORD_HASH");
  const passOk = hash
    ? await verifyPassword(password, hash)
    : env("ADMIN_PASSWORD").length > 0 && timingSafeEqual(password, env("ADMIN_PASSWORD"));
  return userOk && passOk;
}

export interface SessionPayload {
  sub: string;
  iat: number;
  exp: number;
  jti: string;
  role: "owner";
}

export async function createSessionToken(username: string = adminUsername()): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { sub: username, iat: now, exp: now + SESSION_TTL, jti: crypto.randomUUID(), role: "owner" };
  const body = b64urlEncode(JSON.stringify(payload));
  const sig = await hmacHex(sessionSecret(), `session:${body}`);
  return `${body}.${sig}`;
}

export async function verifySessionToken(token: string | null | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  const i = token.lastIndexOf(".");
  if (i <= 0) return null;
  const body = token.slice(0, i);
  const sig = token.slice(i + 1);
  try {
    const expected = await hmacHex(sessionSecret(), `session:${body}`);
    if (!timingSafeEqual(sig, expected)) return null;
    const payload = JSON.parse(b64urlDecode(body)) as SessionPayload;
    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (payload.sub !== adminUsername()) return null;
    return { ...payload, role: "owner" };
  } catch {
    return null;
  }
}

export async function csrfForToken(token: string | null | undefined): Promise<string> {
  if (!token) return "";
  return (await hmacHex(sessionSecret(), `csrf:${token}`)).slice(0, 43);
}

function secureFlag(): string {
  const isProd = globalThis.process?.env?.NODE_ENV === "production";
  return isProd && env("COOKIE_INSECURE") !== "1" ? "; Secure" : "";
}

export function sessionCookie(token: string, maxAge = SESSION_TTL): string {
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly${secureFlag()}; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

export function clearCookie(): string {
  return `${COOKIE_NAME}=; HttpOnly${secureFlag()}; SameSite=Lax; Path=/; Max-Age=0`;
}

export function readCookieFromHeader(header: string | null | undefined, name = COOKIE_NAME): string | null {
  const raw = header || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) {
      try {
        return decodeURIComponent(v.join("="));
      } catch {
        return v.join("=");
      }
    }
  }
  return null;
}

export function readCookie(req: Request): string | null {
  return readCookieFromHeader(req.headers?.get?.("cookie"));
}

export async function getSession(req: Request): Promise<SessionPayload | null> {
  return verifySessionToken(readCookie(req));
}

export async function verifyCsrf(req: Request, submitted: unknown): Promise<boolean> {
  const token = readCookie(req);
  if (!token) return false;
  try {
    const expected = await csrfForToken(token);
    return timingSafeEqual(submitted ?? "", expected);
  } catch {
    return false;
  }
}

export async function requireAdminApi(req: Request): Promise<SessionPayload | null> {
  return getSession(req);
}

export function getClientIp(req: Request): string {
  const cf = req.headers?.get?.("cf-connecting-ip");
  if (cf) return cf;
  const xff = req.headers?.get?.("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return "unknown";
}

// ---------- login rate limiting (D1 table, memory fallback) ----------

const WINDOW = "15 minutes";
const IP_LIMIT = 10;
const USER_LIMIT = 5;
const memoryFailures = new Map<string, number[]>();

function memoryLimited(ip: string, username: string): boolean {
  const cutoff = Date.now() - 15 * 60 * 1000;
  for (const key of [ip, `u:${username}`]) {
    const arr = (memoryFailures.get(key) || []).filter((t) => t > cutoff);
    memoryFailures.set(key, arr);
    if (key === ip && arr.length >= IP_LIMIT) return true;
    if (key === `u:${username}` && arr.length >= USER_LIMIT) return true;
  }
  return false;
}

function memoryRecord(ip: string, username: string, success: boolean) {
  if (success) return;
  const now = Date.now();
  for (const key of [ip, `u:${username}`]) {
    const arr = memoryFailures.get(key) || [];
    arr.push(now);
    memoryFailures.set(key, arr.slice(-50));
  }
}

export async function loginRateLimited(ip: string, username: string): Promise<boolean> {
  const db = await getDB().catch(() => null);
  if (!db) return memoryLimited(ip, username);
  try {
    const row = await db
      .prepare(
        `SELECT COALESCE(SUM(CASE WHEN ip=? AND success=0 AND created_at>=datetime('now','-${WINDOW}') THEN 1 ELSE 0 END),0) AS ip_fail,
                COALESCE(SUM(CASE WHEN username=? AND success=0 AND created_at>=datetime('now','-${WINDOW}') THEN 1 ELSE 0 END),0) AS user_fail
         FROM login_attempts`
      )
      .bind(ip, username)
      .first<{ ip_fail: number; user_fail: number }>();
    return (row?.ip_fail ?? 0) >= IP_LIMIT || (row?.user_fail ?? 0) >= USER_LIMIT;
  } catch {
    return memoryLimited(ip, username);
  }
}

export async function recordLoginAttempt(ip: string, username: string, success: boolean) {
  memoryRecord(ip, username, success);
  const db = await getDB().catch(() => null);
  if (!db) return;
  try {
    await db.prepare("INSERT INTO login_attempts (id,ip,username,success) VALUES (?,?,?,?)").bind(crypto.randomUUID(), ip || "unknown", username || "", success ? 1 : 0).run();
    await db.prepare("DELETE FROM login_attempts WHERE created_at < datetime('now','-1 day')").run();
  } catch {
    // Rate limiting must never break login.
  }
}
