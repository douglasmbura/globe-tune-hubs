# CartoFM

Listen to live radio from every country on an interactive 3D globe: [cartofm.com](https://cartofm.com).

Built with Vite, React, TypeScript, Tailwind CSS, shadcn/ui and react-three-fiber. Station data comes from the public [Radio Browser API](https://www.radio-browser.info/).

## Develop

Requires Node.js 22+ (the production build alone works on 20.19+).

```sh
npm ci
npm run dev        # http://localhost:8080
npm test           # vitest
npm run lint
```

## Build and deploy

```sh
npm run build
```

This runs four steps:

1. `npm run sitemap` writes `public/sitemap.xml` from `scripts/routes.mjs`.
2. `vite build` builds the client app into `dist/`.
3. `vite build --ssr src/entry-server.tsx` builds the server renderer.
4. `node scripts/prerender.mjs` writes static HTML for every public route (`dist/countries/KE/index.html` and so on), `dist/404.html` and the sitemaps (`sitemap.xml` index, `sitemap-pages.xml`, `sitemap-stations.xml`). Country and genre pages list their most-listened stations, fetched from Radio Browser at build time, and the top stations get their own `/stations/{name}-{uuid}` pages.

   Environment knobs: `PRERENDER_FETCH=0` skips the network; `STATIONS_PER_LIST` (default 40) sets how many stations country and genre pages list in their HTML; `STATION_PAGES_PER_COUNTRY` (default 20) and `STATION_PAGES_PER_GENRE` (default 30) control how many station pages are built; `RADIO_BROWSER_API` points at a different API mirror.

Deploy `dist/` to any static host that serves `dist/<path>/index.html` for `/<path>` and falls back to `index.html` for other paths. `public/_headers` sets cache and security headers on hosts that read it (Netlify, Cloudflare Pages).

`npm run build:spa` produces the plain single-page build without prerendering.

## Station data

[Radio Browser](https://www.radio-browser.info/) is the only station source. It is open, community-maintained and public domain, gives every station a stable UUID (used in station page URLs), and checks streams regularly; the app asks only for stations whose last check passed (`hidebroken=true`).

- **Duplicates.** Radio Browser lists some stations more than once. `dedupeStations` treats two entries as one station when their stream URLs match (ignoring scheme, `www`, query and trailing `/` or `;`), or when their names match within the same country and region (ignoring case, accents and format words like "128k" or "AAC"). The most listened copy is kept. The prerenderer writes an instant redirect page for any duplicate that used to have a station page, and the station page itself moves outdated links (merged duplicate or renamed station) to the current URL.
- **Globe placement.** About half of Radio Browser's stations have no coordinates. `placeStations` puts each one near a real station from the same region, else from the same country, else around the country's centre, and marks it `approxLocation: true`. When a station has no country, the country is guessed from its website's domain (vanity domains such as `.fm` are ignored). A placed station keeps its position for the session.

## Languages

Every page except station pages exists in 11 languages. English lives at the root (`/countries/KE`); other languages use a prefix (`/fr/countries/KE`, `/ar/genres/news`). The URL decides the language, each page lists all its translations with `hreflang`, and the sitemap repeats them. Interface strings live in `src/i18n/translations.ts`; search-facing titles, descriptions and intros live in `src/i18n/seoContent.ts`. Non-English copy was machine-assisted, so have native speakers review it.

## Project layout

| Path | What it holds |
| --- | --- |
| `src/AppRoutes.tsx` | Route table shared by the browser app and the prerenderer |
| `src/entry-server.tsx` | Build-time renderer used by `scripts/prerender.mjs` |
| `src/config/site.ts` | Canonical site URL, default title and description |
| `src/components/SEOHead.tsx` | Per-page title, meta, canonical and JSON-LD |
| `src/data/countries.ts` | Countries with a page, and localized country names |
| `src/data/countryRadioContent.ts` | Written country intros used on country pages |
| `src/data/genres.ts` | Genre pages: slug, Radio Browser tags and intro text |
| `src/lib/stationUrl.ts` | Station page URLs |
| `src/services/radioBrowserApi.ts` | Station loading from Radio Browser (worldwide list, per-country, counts, mirror fallback) |
| `src/services/stationCatalog.ts` | Duplicate removal and globe placement for stations without coordinates |
| `src/data/countryGeo.ts` | Country centre points used as the last-resort placement |
| `scripts/` | Sitemap and prerender scripts |

## Adding a page

1. Add the route to `src/AppRoutes.tsx`.
2. Render `<SEOHead>` in the page with a unique title and description.
3. Add the path to `scripts/routes.mjs` so it is prerendered and listed in the sitemap.
