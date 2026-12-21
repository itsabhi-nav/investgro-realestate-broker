/**
 * Extract coordinates from a pasted Google Maps link (or a plain "lat, lng" text).
 * Prefers the exact place pin embedded in Google's data params (!3d…!4d…),
 * then the /@lat,lng viewport centre, then query= params, then a bare coordinate pair.
 */
/** Place name from a Google Maps place URL path, e.g. /place/Prestige+150/ → "Prestige 150". */
export function parsePlaceName(raw: string): string | null {
  const m = raw.match(/\/maps\/place\/([^/@]+)/);
  if (!m) return null;
  try {
    const name = decodeURIComponent(m[1]).replace(/\+/g, " ").trim();
    return name || null;
  } catch {
    return null;
  }
}

export function parseCoordsFromText(raw: string): { lat: number; lng: number } | null {
  let text = raw.trim();
  try { text = decodeURIComponent(text); } catch { /* keep raw */ }
  const candidates = [
    text.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/),
    text.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/),
    text.match(/[?&](?:query|q)=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/),
    text.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/),
  ];
  for (const m of candidates) {
    if (!m) continue;
    const lat = Number(m[1]); const lng = Number(m[2]);
    if (Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) return { lat, lng };
  }
  return null;
}
