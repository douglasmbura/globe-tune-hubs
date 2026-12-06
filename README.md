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
4. `node scripts/prerender.mjs` writes static HTML for every public route (`dist/countries/KE/index.html` and so on) plus `dist/404.html`. Country pages include their most-listened stations, fetched from Radio Browser at build time. Set `PRERENDER_FETCH=0` to skip the network.

Deploy `dist/` to any static host that serves `dist/<path>/index.html` for `/<path>` and falls back to `index.html` for other paths. `public/_headers` sets cache and security headers on hosts that read it (Netlify, Cloudflare Pages).

`npm run build:spa` produces the plain single-page build without prerendering.

## Project layout

| Path | What it holds |
| --- | --- |
| `src/AppRoutes.tsx` | Route table shared by the browser app and the prerenderer |
| `src/entry-server.tsx` | Build-time renderer used by `scripts/prerender.mjs` |
| `src/config/site.ts` | Canonical site URL, default title and description |
| `src/components/SEOHead.tsx` | Per-page title, meta, canonical and JSON-LD |
| `src/data/countries.ts` | Countries with a page, and localized country names |
| `src/data/countryRadioContent.ts` | Written country intros used on country pages |
| `src/services/radioBrowserApi.ts` | Station loading (worldwide list, per-country, counts) |
| `scripts/` | Sitemap and prerender scripts |

## Adding a page

1. Add the route to `src/AppRoutes.tsx`.
2. Render `<SEOHead>` in the page with a unique title and description.
3. Add the path to `scripts/routes.mjs` so it is prerendered and listed in the sitemap.
