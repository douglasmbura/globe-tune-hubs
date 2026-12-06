// Prerenders every public route into static HTML after `vite build`.
//
//   1. vite build                 -> dist/ (client app + index.html template)
//   2. vite build --ssr ...       -> dist-ssr/entry-server.js
//   3. node scripts/prerender.mjs -> dist/<route>/index.html for every route
//
// Country pages are seeded with their most-listened stations from Radio Browser
// so the HTML contains real station names. Set PRERENDER_FETCH=0 to skip the
// network (pages still get their written content and head tags).
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getRoutes, root } from './routes.mjs';

const DIST = path.join(root, 'dist');
const SSR_ENTRY = path.join(root, 'dist-ssr', 'entry-server.js');
const FETCH = process.env.PRERENDER_FETCH !== '0';
const STATIONS_PER_COUNTRY = 60;
const API_SERVERS = ['https://de1.api.radio-browser.info', 'https://nl1.api.radio-browser.info', 'https://at1.api.radio-browser.info'];

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** JSON that is safe inside <script>. */
const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const mapStation = (s) => ({
  id: s.stationuuid,
  name: String(s.name || '').trim(),
  country: s.country,
  countryCode: s.countrycode,
  city: s.state || s.country,
  genre: s.tags ? s.tags.split(',')[0].trim() : 'Radio',
  streamUrl: s.url_resolved || s.url,
  latitude: s.geo_lat ?? 0,
  longitude: s.geo_long ?? 0,
  language: s.language,
  favicon: /^https:\/\//.test(s.favicon || '') ? s.favicon : '',
  clickcount: s.clickcount,
});

let apiDown = !FETCH;
const fetchCountryStations = async (code) => {
  if (apiDown) return [];
  for (const server of API_SERVERS) {
    try {
      const res = await fetch(
        `${server}/json/stations/bycountrycodeexact/${code}?hidebroken=true&order=clickcount&reverse=true&limit=${STATIONS_PER_COUNTRY}`,
        { headers: { 'User-Agent': 'CartoFM-prerender/1.0' }, signal: AbortSignal.timeout(10000) },
      );
      if (!res.ok) continue;
      const data = await res.json();
      return data.filter((s) => String(s.name || '').trim()).map(mapStation);
    } catch {
      // try the next mirror
    }
  }
  return [];
};

const setTag = (html, pattern, replacement) => (pattern.test(html) ? html.replace(pattern, replacement) : html);

const applyHead = (template, head) => {
  if (!head) return template;
  const t = escapeHtml(head.title);
  const d = escapeHtml(head.description);
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`);
  html = setTag(html, /<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${head.robots}" />`);
  html = setTag(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${head.ogType}" />`);
  html = setTag(html, /<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${head.ogLocale}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${head.canonicalUrl}" />`);
  html = setTag(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${head.ogImage}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`);
  html = setTag(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${head.ogImage}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${head.canonicalUrl}" />`);
  if (head.jsonLd) {
    // Same id SEOHead uses, so the client replaces it instead of duplicating it.
    html = html.replace('</head>', `    <script type="application/ld+json" id="page-jsonld">${head.jsonLd.replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  return html;
};

const writePage = (routePath, html) => {
  const file = routePath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, routePath.slice(1), 'index.html');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const main = async () => {
  const template = readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const { render } = await import(pathToFileURL(SSR_ENTRY).href);
  const routes = getRoutes();
  let seeded = 0;

  // Probe the API once so an offline build does not wait on 195 timeouts.
  if (!apiDown && (await fetchCountryStations('US')).length === 0) {
    console.warn('prerender: Radio Browser unreachable, country pages will not list stations');
    apiDown = true;
  }

  const renderOne = async ({ path: routePath }) => {
    const code = routePath.match(/^\/countries\/([A-Z]{2})$/)?.[1];
    const seed = code ? await fetchCountryStations(code) : [];
    if (seed.length) seeded++;
    const { html: body, head } = await render(routePath, seed);
    let html = applyHead(template, head);
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    if (seed.length) {
      html = html.replace('<div id="root">', `<script>window.__CARTOFM_SEED__=${safeJson(seed)}</script>\n    <div id="root">`);
    }
    writePage(routePath, html);
  };

  // Small pool: polite to the public API, still quick.
  const queue = [...routes];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (queue.length) await renderOne(queue.shift());
    }),
  );

  // 404 page for hosts that serve dist/404.html on unknown paths.
  const notFound = await render('/__not_found__');
  writeFileSync(
    path.join(DIST, '404.html'),
    applyHead(template, notFound.head).replace('<div id="root"></div>', `<div id="root">${notFound.html}</div>`),
  );

  rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
  console.log(`prerender: ${routes.length} pages + 404.html (${seeded} country pages with station lists)`);
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
