const fallback = "http://localhost:3000";

export function getSiteUrl(): URL {
  const raw =
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : fallback);
  try {
    return new URL(raw);
  } catch {
    return new URL(fallback);
  }
}

/** @deprecated use getSiteUrl() for runtime-correct value */
export const SITE_URL = getSiteUrl();

export const siteUrl = (path = "") => new URL(path, getSiteUrl()).toString();
