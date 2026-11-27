# Investgro

Real estate website built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

Pages: Home, Properties (search and filters), Property details, Compare, About, Contact, Privacy, Terms, Cookies, and a landing page template for ad campaigns at `/lp/<property-slug>`.

## Run it

You need Node.js 20.9 or newer (22 recommended) and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (run `build` first) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run blur` | Regenerate image blur placeholders after adding photos |

No API keys or secret environment variables are required. Before sharing or deploying, set
`NEXT_PUBLIC_SITE_URL` to the exact public HTTPS origin (for example,
`https://homes.example.com`), then redeploy. On Vercel, the production URL is detected
from `VERCEL_PROJECT_PRODUCTION_URL` when this variable is not set. The localhost default
is suitable only for local development.

## Where things live

```
src/
  app/                 Routes
    page.tsx             Home
    properties/          Listing page and /properties/[slug]
    compare/             Compare two properties
    lp/[slug]/           Ad landing page template
    api/enquiry/         Receives every enquiry form (see below)
  components/
    home/ property/ site/ landing/ ui/
  lib/
    data.ts              All content: site details, cities, developers, properties, photos
    landing.ts           Landing page copy, built from a property (admin panel hook)
    contact.ts           Call, WhatsApp and tracking helpers
public/images/         Photographs
```

## Things to change before launch

1. **Brand and contact details.** `SITE` at the top of `src/lib/data.ts`: name, phone, WhatsApp number (country code first, digits only), email, address, hours. Every page reads from it.
2. **Properties.** `LISTINGS` in `src/lib/data.ts`. Each property can also carry optional fields (`price`, `priceMax`, `bhk`, `possession`, `rera`, `status`, `units`, `towers`, `floors`, `acres`, `floorPlans`, `nearby`, `developerAbout`). Anything you fill in shows up automatically; anything you leave out shows "On request" or is hidden. Nothing is made up.
3. **Photos.** Put files in `public/images/`, register them in `PH` in `src/lib/data.ts`, then run `npm run blur`. The photos included are demo images from Wikimedia Commons (various Creative Commons licences). Replace them with your own before going live.
4. **Receiving enquiries.** Forms post to `src/app/api/enquiry/route.ts`, which currently only logs the request to the server console. Add your email, CRM or database call where the `console.log` is. Each lead includes the page and ad parameters (`source`), so you can see which campaign sent it.
5. **Legal pages.** `/privacy`, `/terms` and `/cookies` contain starter text. Have them reviewed.
6. **Analytics.** Call, WhatsApp and form events are pushed to `window.dataLayer` (Google Tag Manager style). Add your GTM or pixel snippet to `src/app/layout.tsx` to start receiving them.

## Landing pages

`/lp/lodha-park-mumbai` is the template. Use `/lp/<slug>?utm_source=google&utm_campaign=...` as the ad destination. The page has no site navigation on purpose, is excluded from search engines, and reads its copy from `getLanding()` in `src/lib/landing.ts`. When an admin panel exists, return a stored config from that function instead.

## Notes

- The site uses `next/font` (Google Fonts) and loads Google Maps embeds, so an internet connection is needed for those.
- Smooth scrolling, the search palette and the form libraries load after the first paint to keep slow connections fast.
