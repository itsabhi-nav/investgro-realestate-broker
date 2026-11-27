const fallback = "http://localhost:3000";

export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : fallback),
);

export const siteUrl = (path = "") => new URL(path, SITE_URL).toString();
