// Public read layer: D1 first (when seeded), static fallback otherwise.
// Same pattern as Samvad's lib/store.js, adapted to Investgro's sync Listing shape.
// Pages/components call these from Server Components; client components get the
// same data through SiteDataProvider (see components/site/site-data.tsx).

import { BUILDERS as STATIC_BUILDERS, CITIES as STATIC_CITIES, LISTINGS as STATIC_LISTINGS, SITE as STATIC_SITE, TYPES as STATIC_TYPES, type Listing, type PhotoRef } from "./data";
import { ABOUT_DEFAULT, HOME_DEFAULT, META_DEFAULT, PAGE_DEFAULTS, SITE_DEFAULT, type AboutContent, type HomeContent, type MetaSettings, type PageContent, type SiteSettings } from "./defaults";
import { dbReady, j, qAll, qFirst } from "./db";
import { getLanding, type LandingConfig } from "./landing";

export type { SiteSettings, HomeContent, MetaSettings, PageContent, AboutContent };
export interface City {
  name: string;
  photo: PhotoRef;
  note: string;
}

export const STATIC_CITIES_TYPED: City[] = STATIC_CITIES.map((c) => ({ name: c.name, photo: c.photo, note: c.note }));

async function getSetting<T>(key: string, fallback: T): Promise<T> {
  if (!(await dbReady())) return fallback;
  try {
    const row = await qFirst<{ value: string }>("SELECT value FROM site_settings WHERE key=?", [key]);
    if (!row) return fallback;
    return { ...fallback, ...j<T>(row.value, fallback) };
  } catch {
    return fallback;
  }
}

export async function getSite(): Promise<SiteSettings> {
  return getSetting<SiteSettings>("site", { ...SITE_DEFAULT, ...STATIC_SITE });
}

export async function getMeta(): Promise<MetaSettings> {
  return getSetting<MetaSettings>("meta", META_DEFAULT);
}

export async function getHome(): Promise<HomeContent> {
  return getSetting<HomeContent>("home", HOME_DEFAULT);
}

export async function getAbout(): Promise<AboutContent> {
  return getSetting<AboutContent>("about", ABOUT_DEFAULT);
}

interface PropertyRow {
  slug: string; status: string; name: string; builder: string | null; city: string | null; locality: string | null;
  type: string; featured: number; photos: string; blurb: string | null; price: number | null; price_max: number | null;
  bhk: string | null; possession: string | null; rera: string | null; construction_status: string | null;
  units: number | null; towers: number | null; floors: number | null; acres: number | null;
  amenities: string; floor_plans: string | null; nearby: string | null; developer_about: string | null; disclaimer: string | null;
  map_lat: number | null; map_lng: number | null;
  seo_title: string | null; seo_description: string | null;
}

function rowToListing(r: PropertyRow): Listing {
  const l: Listing = {
    slug: r.slug,
    name: r.name,
    builder: r.builder ?? "",
    city: r.city ?? "",
    locality: r.locality ?? "",
    type: r.type || "Apartment",
    featured: !!r.featured,
    photos: j<PhotoRef[]>(r.photos, []),
    blurb: r.blurb ?? "",
    amenities: j<string[]>(r.amenities, []),
  };
  if (r.price != null) l.price = Number(r.price);
  if (r.price_max != null) l.priceMax = Number(r.price_max);
  if (r.bhk) l.bhk = r.bhk;
  if (r.possession) l.possession = r.possession;
  if (r.rera) l.rera = r.rera;
  if (r.construction_status) l.status = r.construction_status;
  if (r.units != null) l.units = Number(r.units);
  if (r.towers != null) l.towers = Number(r.towers);
  if (r.floors != null) l.floors = Number(r.floors);
  if (r.acres != null) l.acres = Number(r.acres);
  const fp = j<Listing["floorPlans"]>(r.floor_plans, []);
  if (fp && fp.length) l.floorPlans = fp;
  const near = j<Listing["nearby"]>(r.nearby, []);
  if (near && near.length) l.nearby = near;
  if (r.developer_about) l.developerAbout = r.developer_about;
  if (r.disclaimer) l.disclaimer = r.disclaimer;
  if (r.map_lat != null) l.mapLat = Number(r.map_lat);
  if (r.map_lng != null) l.mapLng = Number(r.map_lng);
  return l;
}

export async function getListings(): Promise<Listing[]> {
  if (await dbReady()) {
    try {
      const rows = await qAll<PropertyRow>("SELECT * FROM properties WHERE status='published' ORDER BY ord ASC, created_at ASC");
      if (rows.length) return rows.map(rowToListing);
    } catch (e) {
      console.warn("[store] listings DB read failed, using static:", e instanceof Error ? e.message : e);
    }
  }
  return STATIC_LISTINGS;
}

export async function getListing(slug: string): Promise<Listing | null> {
  const all = await getListings();
  return all.find((l) => l.slug === slug) || null;
}

/** SEO overrides stored on the property row (admin), if any. */
export async function getSeo(slug: string): Promise<{ title?: string; description?: string }> {
  if (await dbReady()) {
    try {
      const row = await qFirst<{ seo_title: string | null; seo_description: string | null }>("SELECT seo_title, seo_description FROM properties WHERE slug=?", [slug]);
      if (row) return { title: row.seo_title || undefined, description: row.seo_description || undefined };
    } catch { /* fall through */ }
  }
  return {};
}

export async function getCities(): Promise<City[]> {
  if (await dbReady()) {
    try {
      const rows = await qAll<{ name: string; photo: string | null; note: string | null }>(
        "SELECT name, photo, note FROM cities WHERE status='published' ORDER BY ord ASC"
      );
      if (rows.length) return rows.map((r) => ({ name: r.name, photo: r.photo ?? "", note: r.note ?? "" }));
    } catch { /* static fallback */ }
  }
  return STATIC_CITIES_TYPED;
}

export async function getBuilders(): Promise<string[]> {
  if (await dbReady()) {
    try {
      const rows = await qAll<{ name: string }>("SELECT name FROM builders WHERE status='published' ORDER BY ord ASC, name ASC");
      if (rows.length) return rows.map((r) => r.name);
    } catch { /* static fallback */ }
  }
  return [...STATIC_BUILDERS];
}

export interface BuilderRich {
  name: string;
  image: string | null;
  description: string | null;
}

export async function getBuildersRich(): Promise<BuilderRich[]> {
  if (await dbReady()) {
    try {
      const rows = await qAll<{ name: string; image: string | null; description: string | null }>(
        "SELECT name, image, description FROM builders WHERE status='published' ORDER BY ord ASC, name ASC"
      );
      if (rows.length) return rows;
    } catch { /* static fallback below */ }
  }
  return (await getBuilders()).map((name) => ({ name, image: null, description: null }));
}

export async function getBuilderDetail(name: string): Promise<BuilderRich | null> {
  const all = await getBuildersRich();
  return all.find((b) => b.name === name) || null;
}

export async function getTypes(): Promise<string[]> {
  const listings = await getListings();
  const types = [...new Set(listings.map((l) => l.type).filter(Boolean))];
  return types.length ? types : [...STATIC_TYPES];
}

export interface LandingOverride {
  enabled: boolean;
  indexable: boolean;
  badge?: string;
  headline?: string;
  sub?: string;
  ctaLabel?: string;
  formTitle?: string;
  formText?: string;
  highlights?: { title: string; text: string }[];
  trust?: string[];
  why?: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  faq?: [string, string][];
}

export async function getLandingOverride(slug: string): Promise<LandingOverride | null> {
  if (await dbReady()) {
    try {
      const row = await qFirst<{ enabled: number; indexable: number; badge: string | null; headline: string | null; sub: string | null; cta_label: string | null; form_title: string | null; form_text: string | null; highlights: string | null; trust: string | null; why: string | null; steps: string | null; faq: string | null }>(
        "SELECT enabled, indexable, badge, headline, sub, cta_label, form_title, form_text, highlights, trust, why, steps, faq FROM landing_configs WHERE slug=?",
        [slug]
      );
      if (row) {
        return {
          enabled: !!row.enabled,
          indexable: !!row.indexable,
          badge: row.badge || undefined,
          headline: row.headline || undefined,
          sub: row.sub || undefined,
          ctaLabel: row.cta_label || undefined,
          formTitle: row.form_title || undefined,
          formText: row.form_text || undefined,
          highlights: j<{ title: string; text: string }[] | null>(row.highlights, null) || undefined,
          trust: j<string[] | null>(row.trust, null) || undefined,
          why: j<{ title: string; text: string }[] | null>(row.why, null) || undefined,
          steps: j<{ title: string; text: string }[] | null>(row.steps, null) || undefined,
          faq: j<[string, string][] | null>(row.faq, null) || undefined,
        };
      }
    } catch { /* fall through */ }
  }
  return null;
}

/** Listing + landing config for /lp/<slug>, with DB override merged over the derived default. */
export async function getLandingFor(slug: string): Promise<{ l: Listing; c: LandingConfig; override: LandingOverride } | null> {
  const l = await getListing(slug);
  if (!l) return null;
  const base = getLanding(slug);
  const override = (await getLandingOverride(slug)) ?? { enabled: true, indexable: slug === "prestige-sector-150" };
  const c: LandingConfig = base
    ? {
        ...base.c,
        badge: override.badge || base.c.badge,
        headline: override.headline || base.c.headline,
        sub: override.sub || base.c.sub,
        ctaLabel: override.ctaLabel || base.c.ctaLabel,
        formTitle: override.formTitle || base.c.formTitle,
        formText: override.formText || base.c.formText,
        highlights: override.highlights && override.highlights.length ? override.highlights : base.c.highlights,
        trust: override.trust && override.trust.length ? override.trust : base.c.trust,
        why: override.why && override.why.length ? override.why : base.c.why,
        steps: override.steps && override.steps.length ? override.steps : base.c.steps,
        faq: override.faq && override.faq.length ? (override.faq as LandingConfig["faq"]) : base.c.faq,
      }
    : { slug, badge: override.badge || "", headline: l.name, sub: override.sub || l.blurb, ctaLabel: "Get price and floor plans", formTitle: override.formTitle || "Get the price list", formText: "", highlights: [], trust: [], why: [], steps: [], faq: override.faq || [] };
  return { l, c, override };
}

export async function getPage(key: string): Promise<PageContent> {
  const fallback = PAGE_DEFAULTS[key] || { title: key, intro: "", sections: [] };
  if (await dbReady()) {
    try {
      const row = await qFirst<{ title: string | null; intro: string | null; sections: string }>("SELECT title, intro, sections FROM pages WHERE key=?", [key]);
      if (row) return { title: row.title || fallback.title, intro: row.intro ?? fallback.intro, sections: j<PageContent["sections"]>(row.sections, fallback.sections) };
    } catch { /* static fallback */ }
  }
  return fallback;
}

export async function getIndexableLandingSlugs(): Promise<string[]> {
  if (await dbReady()) {
    try {
      const rows = await qAll<{ slug: string }>(
        "SELECT p.slug FROM properties p LEFT JOIN landing_configs lc ON lc.slug = p.slug WHERE p.status='published' AND ((lc.enabled=1 AND lc.indexable=1) OR (lc.slug IS NULL AND p.slug='prestige-sector-150'))"
      );
      return rows.map((r) => r.slug);
    } catch { /* static fallback */ }
  }
  return ["prestige-sector-150"];
}
