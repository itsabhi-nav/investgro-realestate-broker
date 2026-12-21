import { NextResponse } from "next/server";
import { requireAdminApi, verifyCsrf } from "@/lib/auth";
import { parseCoordsFromText, parsePlaceName } from "@/lib/map-link";

export const dynamic = "force-dynamic";

/** Only Google Maps hosts may be fetched — prevents SSRF to internal/metadata endpoints. */
function isAllowedHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  return (
    h === "maps.app.goo.gl" ||
    h === "goo.gl" ||
    h === "google.com" ||
    h.endsWith(".google.com") ||
    /^google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h) ||
    /^www\.google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(h)
  );
}

async function readCapped(res: Response, cap = 256000): Promise<string> {
  const len = Number(res.headers.get("content-length") || 0);
  if (len > cap) return "";
  if (!res.body) return "";
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > cap) { await reader.cancel().catch(() => {}); break; }
    chunks.push(value);
  }
  const buf = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { buf.set(c, off); off += c.length; }
  return new TextDecoder().decode(buf);
}

/**
 * Resolves a pasted Google Maps link to coordinates for the property map-pin picker.
 * Long google.com/maps links already contain the coordinates and are parsed directly.
 * Short links (maps.app.goo.gl / goo.gl) return a JavaScript redirect page to browsers,
 * but answer plain HTTP clients (e.g. a bot user-agent) with a real redirect to the full
 * place URL — so the lookup is done server-side with such a user-agent.
 */
export async function POST(req: Request) {
  const session = await requireAdminApi(req);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "validation" }, { status: 400 });
  if (!(await verifyCsrf(req, form.get("_csrf")))) return NextResponse.json({ error: "csrf" }, { status: 403 });

  const raw = String(form.get("url") || "").trim().slice(0, 2000);
  if (!raw) return NextResponse.json({ error: "validation" }, { status: 400 });

  const direct = parseCoordsFromText(raw);
  if (direct) return NextResponse.json({ ...direct, name: parsePlaceName(raw) });

  let url: URL;
  try {
    url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
  } catch {
    return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  }
  if (!["http:", "https:"].includes(url.protocol)) return NextResponse.json({ error: "invalid_url" }, { status: 400 });
  if (!isAllowedHost(url.hostname)) return NextResponse.json({ error: "host_not_allowed" }, { status: 400 });

  try {
    let current = url.toString();
    for (let hop = 0; hop < 4; hop++) {
      const res = await fetch(current, {
        redirect: "manual",
        headers: { "User-Agent": "Googlebot" },
        signal: AbortSignal.timeout(8000),
      });
      const hit = parseCoordsFromText(res.url || "") || parseCoordsFromText(res.headers.get("location") || "");
      if (hit) return NextResponse.json({ ...hit, name: parsePlaceName(res.headers.get("location") || "") || parsePlaceName(res.url || "") });
      const location = res.headers.get("location");
      if (res.status >= 300 && res.status < 400 && location) {
        const nextUrl = new URL(location, current);
        if (!isAllowedHost(nextUrl.hostname)) break; // redirect left Google's hosts — stop.
        current = nextUrl.toString();
        const next = parseCoordsFromText(current);
        if (next) return NextResponse.json({ ...next, name: parsePlaceName(current) });
        continue;
      }
      if (res.status === 200) {
        // Last resort: coordinate patterns embedded in the returned page (size-capped read).
        const body = await readCapped(res);
        const fromBody = parseCoordsFromText(body);
        if (fromBody) return NextResponse.json(fromBody);
      }
      break;
    }
  } catch {
    return NextResponse.json({ error: "resolve_failed" }, { status: 502 });
  }
  return NextResponse.json({ error: "no_coords" }, { status: 400 });
}
