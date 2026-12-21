-- Investgro :: Cloudflare D1 (SQLite) schema
-- Structured repeatable fields (photos/amenities/floor_plans/nearby/faq/sections) are JSON text.
-- properties.status here means PUBLISH status: published | draft | archived.
-- The public site only ever shows published rows; DB absent/empty -> static fallback (src/lib/data.ts).

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,          -- 'site' | 'home' | 'meta' | 'about'
  value      TEXT NOT NULL,             -- JSON
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS cities (
  id     TEXT PRIMARY KEY,              -- slug from name
  name   TEXT NOT NULL UNIQUE,
  photo  TEXT,                          -- photo key (seeded) or media URL
  note   TEXT,
  ord    INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published'   -- published | draft | archived
);

CREATE TABLE IF NOT EXISTS builders (
  name        TEXT PRIMARY KEY,
  description TEXT,
  image       TEXT,
  ord         INTEGER NOT NULL DEFAULT 0,
  status      TEXT NOT NULL DEFAULT 'published'
);

CREATE TABLE IF NOT EXISTS properties (
  slug        TEXT PRIMARY KEY,
  status      TEXT NOT NULL DEFAULT 'published',   -- publish status: published | draft | archived
  name        TEXT NOT NULL,
  builder     TEXT,
  city        TEXT,
  locality    TEXT,
  type        TEXT NOT NULL DEFAULT 'Apartment',
  featured    INTEGER NOT NULL DEFAULT 0,
  photos      TEXT NOT NULL DEFAULT '[]',          -- JSON [{key|src,w,h,alt}] or ["photo-key", ...]
  blurb       TEXT,
  price       REAL,                                -- in Lakhs (frontend fmtPrice: >=100 -> Cr)
  price_max   REAL,
  bhk         TEXT,
  possession  TEXT,
  rera        TEXT,
  construction_status TEXT,                        -- frontend Listing.status e.g. "Ready To Move"
  units       INTEGER,
  towers      INTEGER,
  floors      INTEGER,
  acres       REAL,
  amenities   TEXT NOT NULL DEFAULT '[]',          -- JSON string[]
  floor_plans TEXT DEFAULT '[]',                   -- JSON [{bhk,sqft,price?}]
  nearby      TEXT DEFAULT '[]',                   -- JSON [{kind,name,km}]
  developer_about TEXT,
  disclaimer  TEXT,
  map_lat     REAL,                                -- exact Google Maps pin (blank = auto text search)
  map_lng     REAL,
  seo_title       TEXT,
  seo_description TEXT,
  ord         INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_builder ON properties(builder);

CREATE TABLE IF NOT EXISTS landing_configs (
  slug      TEXT PRIMARY KEY,           -- -> properties.slug
  enabled   INTEGER NOT NULL DEFAULT 1,
  indexable INTEGER NOT NULL DEFAULT 0,
  badge     TEXT,
  headline  TEXT,
  sub       TEXT,
  cta_label TEXT,
  form_title TEXT,
  form_text TEXT,
  highlights TEXT,
  trust     TEXT,
  why       TEXT,
  steps     TEXT,
  faq       TEXT,                       -- JSON [[question, answer], ...]
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pages (
  key        TEXT PRIMARY KEY,          -- 'privacy-policy' | 'terms' | 'cookies'
  title      TEXT,
  intro      TEXT,
  sections   TEXT NOT NULL DEFAULT '[]', -- JSON [{h, p:[...]}]
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS leads (
  id             TEXT PRIMARY KEY,
  name           TEXT NOT NULL,
  phone          TEXT NOT NULL,
  email          TEXT,
  property       TEXT,
  kind           TEXT NOT NULL DEFAULT 'enquiry',  -- enquiry|visit|callback|brochure|price
  message        TEXT,
  purpose        TEXT,
  timeline       TEXT,
  visit_date     TEXT,
  visit_time     TEXT,
  visit_mode     TEXT,
  source         TEXT,                              -- page path + utm params
  status         TEXT NOT NULL DEFAULT 'new',       -- new|contacted|visit_booked|qualified|closed|lost
  assignee       TEXT,
  notes          TEXT,
  follow_up_date TEXT,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at     TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at);
CREATE INDEX IF NOT EXISTS idx_leads_property ON leads(property);

CREATE TABLE IF NOT EXISTS media (
  id         TEXT PRIMARY KEY,
  kind       TEXT NOT NULL,             -- 'image' | 'pdf'
  r2_key     TEXT NOT NULL,
  url        TEXT,
  filename   TEXT,
  mime       TEXT,
  bytes      INTEGER,
  width      INTEGER,
  height     INTEGER,
  title      TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS audit_log (
  id         TEXT PRIMARY KEY,
  admin      TEXT,
  action     TEXT NOT NULL,
  entity     TEXT NOT NULL,
  entity_id  TEXT,
  diff       TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id         TEXT PRIMARY KEY,
  ip         TEXT,
  username   TEXT,
  success    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_login_attempts_ip ON login_attempts(ip, created_at);
CREATE INDEX IF NOT EXISTS idx_login_attempts_user ON login_attempts(username, created_at);
