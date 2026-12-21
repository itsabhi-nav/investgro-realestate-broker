# Investgro Admin Panel + Cloudflare Backend

Same format as Samvad: one Next.js app, public site + `/admin` panel + APIs.
Database: **Cloudflare D1** (SQLite). Photos/PDFs: **Cloudflare R2**. Deploy: **Cloudflare Workers via OpenNext**.

Public design is unchanged. Pages read from D1 through `src/lib/store.ts` and
fall back to the built-in static content (`src/lib/data.ts` + `src/lib/defaults.ts`)
whenever the DB is empty/unavailable, so the site never breaks.

## Local setup (end-to-end test)

```bash
npm install
cp .dev.vars.example .dev.vars   # set ADMIN_PASSWORD + SESSION_SECRET (dev values are fine locally)
npm run db:local                 # creates local D1 schema + seeds current website content
npm run dev                      # http://localhost:3000  ->  http://localhost:3000/admin
```

Local admin login (from `.dev.vars`): username `admin`, password = `ADMIN_PASSWORD` in `.dev.vars`.

Notes:
- `next dev` gets local D1/R2 bindings via `initOpenNextCloudflareForDev()` (miniflare).
- Local R2/d1 state lives in `.wrangler/` (gitignored).
- Regenerate seed after editing static data: `npm run db:seed`.
- Password hash (production): `npm run hash-password -- "your-long-password"` → set `ADMIN_PASSWORD_HASH`.

## Production (Cloudflare) setup — when ready to deploy

1. `npx wrangler login`
2. `npx wrangler d1 create investgro` → paste the real `database_id` into `wrangler.toml`
3. `npx wrangler r2 bucket create investgro-media`
4. Set `SITE_URL` / `NEXT_PUBLIC_SITE_URL` in `wrangler.toml` `[vars]` to the production domain.
5. `npx wrangler d1 execute investgro --remote --file=db/schema.sql`
6. `npm run db:seed && npx wrangler d1 execute investgro --remote --file=db/seed.sql`
7. Worker secrets (dashboard → Worker → Settings → Variables and Secrets, or `wrangler secret put`):
   `SESSION_SECRET`, `ADMIN_PASSWORD_HASH` (preferred) or `ADMIN_PASSWORD`, `ADMIN_USERNAME`.
8. `npm run deploy`

## What the admin controls

- **Dashboard**: new leads, today's leads, upcoming visits, live properties.
- **Leads**: every website enquiry (saved before WhatsApp opens), status/assignee/follow-up/notes, CSV export.
- **Properties**: all listing fields, photos (upload to R2), amenities, floor plans, nearby, featured, draft/published.
- **Cities / Builders**: masters feeding filters, home sections, footer and search.
- **Landing Pages**: per-property `/lp/<slug>` badge, intro, FAQ, on/off, Google indexing on/off.
- **Legal Pages**: Privacy Policy, Terms, Cookies text.
- **Site Settings**: phone/WhatsApp/email/address/hours, Meta Pixel / GTM IDs, homepage and About text.
- **Media Library**: uploaded files (read-only list with URLs).

Security: PBKDF2 passwords, signed HttpOnly session cookie, CSRF on every admin mutation,
login rate limiting (D1 `login_attempts`), audit log, parameterized SQL only.
