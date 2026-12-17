// Prerenders every public route into static HTML after `vite build`.
//
//   1. vite build                 -> dist/ (client app + index.html template)
//   2. vite build --ssr ...       -> dist-ssr/entry-server.js
//   3. node scripts/prerender.mjs -> dist/<route>/index.html + sitemaps
//
// Country and genre pages are seeded with their most-listened stations from
// Radio Browser, and the top stations get their own pages. Set PRERENDER_FETCH=0
// to skip the network (static, country and genre pages still prerender).
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root } from './routes.mjs';

const SITE_URL = 'https://cartofm.com';
const DIST = path.join(root, 'dist');
const SSR_ENTRY = path.join(root, 'dist-ssr', 'entry-server.js');
const FETCH = process.env.PRERENDER_FETCH !== '0';
const STATIONS_PER_LIST = Number(process.env.STATIONS_PER_LIST ?? 40);
/** Station pages per country and per genre. Keeps the build to a few thousand pages. */
const STATION_PAGES_PER_COUNTRY = Number(process.env.STATION_PAGES_PER_COUNTRY ?? 20);
const STATION_PAGES_PER_GENRE = Number(process.env.STATION_PAGES_PER_GENRE ?? 30);
const API_SERVERS = process.env.RADIO_BROWSER_API
  ? [process.env.RADIO_BROWSER_API]
  : ['https://de1.api.radio-browser.info', 'https://nl1.api.radio-browser.info', 'https://at1.api.radio-browser.info', 'https://de2.api.radio-browser.info', 'https://fi1.api.radio-browser.info'];
const STATIC_ROUTES = ['/', '/countries', '/genres', '/guide', '/who-we-are', '/terms', '/privacy'];
/** Pages written in English only, outside the blog. */
const ENGLISH_ONLY_ROUTES = ['/faq', '/contact'];

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escapeXml = escapeHtml;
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
  latitude: Number(s.geo_lat) || 0,
  longitude: Number(s.geo_long) || 0,
  language: s.language,
  favicon: /^https:\/\//.test(s.favicon || '') ? s.favicon : '',
  clickcount: s.clickcount,
  tags: s.tags ? s.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 12) : [],
  homepage: s.homepage || undefined,
  bitrate: s.bitrate || undefined,
  codec: s.codec || undefined,
});

let apiDown = !FETCH;
const apiGet = async (pathAndQuery) => {
  if (apiDown) return [];
  for (const server of API_SERVERS) {
    try {
      const res = await fetch(`${server}${pathAndQuery}`, {
        headers: { 'User-Agent': 'CartoFM-prerender/1.0' },
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return await res.json();
    } catch {
      // try the next mirror
    }
  }
  return [];
};

const validStations = (list) =>
  list.filter((s) => s.stationuuid && String(s.name || '').trim() && /^https?:\/\//i.test(s.url_resolved || s.url || '')).map(mapStation);
// Fetch extra so the lists stay full after duplicates are removed.
const listQuery = `hidebroken=true&order=clickcount&reverse=true&limit=${Math.ceil(STATIONS_PER_LIST * 1.5)}`;

/** Raw lists, most listened first, with duplicates still in. */
const fetchCountry = async (code) => validStations(await apiGet(`/json/stations/bycountrycodeexact/${code}?${listQuery}`));
const fetchGenre = async (tags) => {
  const lists = await Promise.all(tags.map((t) => apiGet(`/json/stations/bytagexact/${encodeURIComponent(t)}?${listQuery}`)));
  const seen = new Set();
  return validStations(
    lists.flat().filter((s) => !seen.has(s.stationuuid) && seen.add(s.stationuuid)).sort((a, b) => b.clickcount - a.clickcount),
  );
};

/** Instant redirect page for a station URL that moved (merged duplicate). */
const redirectHtml = (target) => {
  const url = escapeHtml(SITE_URL + target);
  return `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8" />\n<title>Moved – CartoFM</title>\n<link rel="canonical" href="${url}" />\n<meta http-equiv="refresh" content="0; url=${escapeHtml(target)}" />\n<script>location.replace(${safeJson(target)})</script>\n</head>\n<body><a href="${escapeHtml(target)}">${url}</a></body>\n</html>\n`;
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
  if (head.alternates?.length) {
    const links = head.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('\n    ');
    html = html.replace(/(<link rel="canonical" href="[^"]*" \/>)/, `$1\n    ${links}`);
  }
  if (head.lang) {
    const htmlLang = head.lang === 'zh' ? 'zh-Hans' : head.lang;
    html = html.replace(/<html lang="[^"]*">/, `<html lang="${htmlLang}"${head.lang === 'ar' ? ' dir="rtl"' : ''}>`);
  }
  if (head.jsonLd) {
    // Same id SEOHead uses, so the client replaces it instead of duplicating it.
    html = html.replace('</head>', `    <script type="application/ld+json" id="page-jsonld">${head.jsonLd.replace(/</g, '\\u003c')}</script>\n  </head>`);
  }
  return html;
};

const outFile = (routePath) =>
  routePath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, decodeURIComponent(routePath).slice(1), 'index.html');

const writeSitemap = (name, paths, lastmod) => {
  const body = paths
    .map((p) => `  <url><loc>${escapeXml(SITE_URL + p)}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  writeFileSync(
    path.join(DIST, name),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  );
};

const pool = async (items, size, fn) => {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
};

const main = async () => {
  const template = readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const { render, COUNTRY_CODES, GENRES, BLOG_POSTS, stationPath, LANGS, HREFLANG, localizePath, dedupeStations, canonicalStationId } = await import(
    pathToFileURL(SSR_ENTRY).href
  );

  // Probe the API once so an offline build does not wait on hundreds of timeouts.
  if (!apiDown && (await fetchCountry('US')).length === 0) {
    console.warn('prerender: Radio Browser unreachable, pages will not list stations');
    apiDown = true;
  }

  const renderPage = async (routePath, seed = []) => {
    const { html: body, head } = await render(routePath, seed);
    let html = applyHead(template, head);
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    if (seed.length) {
      html = html.replace('<div id="root">', `<script>window.__CARTOFM_SEED__=${safeJson(seed)}</script>\n    <div id="root">`);
    }
    const file = outFile(routePath);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, html);
  };

  // 1. Gather station lists, without duplicates. Duplicates that used to get a station page
  //    (they were in the raw top lists) get a redirect to the copy that was kept.
  const byCountry = new Map();
  const byGenre = new Map();
  const formerPages = new Map();
  const collect = (raw, pagesPerList) => {
    for (const s of raw.slice(0, pagesPerList)) formerPages.set(s.id, s);
    return dedupeStations(raw).slice(0, STATIONS_PER_LIST);
  };
  await pool(COUNTRY_CODES, 6, async (code) => byCountry.set(code, collect(await fetchCountry(code), STATION_PAGES_PER_COUNTRY)));
  await pool(GENRES, 4, async (g) => byGenre.set(g.slug, collect(await fetchGenre(g.tags), STATION_PAGES_PER_GENRE)));

  // 2. Static, country and genre pages, in every language (/fr/countries/KE ...).
  const basePaths = [...STATIC_ROUTES];
  const seeds = new Map();
  for (const code of COUNTRY_CODES) {
    basePaths.push(`/countries/${code}`);
    seeds.set(`/countries/${code}`, byCountry.get(code) ?? []);
  }
  for (const g of GENRES) {
    const seed = byGenre.get(g.slug) ?? [];
    seeds.set(`/genres/${g.slug}`, seed);
    // Genres with no stations still render, but stay out of the sitemap until they have some.
    if (seed.length || apiDown) basePaths.push(`/genres/${g.slug}`);
  }
  const jobs = [];
  for (const base of new Set([...basePaths, ...seeds.keys()])) {
    for (const lang of LANGS) jobs.push([localizePath(base, lang), seeds.get(base) ?? []]);
  }
  await pool(jobs, 8, ([p, seed]) => renderPage(p, seed));
  const pagePaths = basePaths;

  // 2b. Blog index and posts: English-only, one page each.
  const blogPaths = ['/blog', ...BLOG_POSTS.map((p) => `/blog/${p.slug}`)];
  await pool(blogPaths, 8, (p) => renderPage(p));
  // 2c. Other English-only pages (help and contact).
  await pool(ENGLISH_ONLY_ROUTES, 4, (p) => renderPage(p));

  // 3. Station pages for the most-listened stations of each country and genre.
  const stationPages = new Map();
  for (const list of byCountry.values()) for (const s of list.slice(0, STATION_PAGES_PER_COUNTRY)) stationPages.set(s.id, s);
  for (const list of byGenre.values()) for (const s of list.slice(0, STATION_PAGES_PER_GENRE)) stationPages.set(s.id, s);
  const stationPaths = [];
  await pool([...stationPages.values()], 8, async (station) => {
    const p = stationPath(station);
    if (!p) return;
    stationPaths.push(p);
    const related = (byCountry.get(station.countryCode?.toUpperCase()) ?? []).filter((s) => s.id !== station.id).slice(0, 12);
    await renderPage(p, [station, ...related]);
  });

  // 3b. Redirects for merged duplicates whose page existed before.
  const known = new Map();
  for (const list of [...byCountry.values(), ...byGenre.values()]) for (const s of list) known.set(s.id.toLowerCase(), s);
  const written = new Set(stationPaths);
  let redirects = 0;
  for (const old of formerPages.values()) {
    const target = known.get(canonicalStationId(old.id));
    if (!target || target.id.toLowerCase() === old.id.toLowerCase()) continue;
    const from = stationPath(old);
    const to = stationPath(target);
    if (!from || !to || from === to || written.has(from)) continue;
    const file = outFile(from);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, redirectHtml(to));
    redirects++;
  }

  // 4. 404 page for hosts that serve dist/404.html on unknown paths.
  const notFound = await render('/__not_found__');
  writeFileSync(
    path.join(DIST, '404.html'),
    applyHead(template, notFound.head).replace('<div id="root"></div>', `<div id="root">${notFound.html}</div>`),
  );

  // 5. Sitemaps: an index pointing at one file per page type.
  const lastmod = new Date().toISOString().slice(0, 10);
  // Every language version is listed with reciprocal hreflang alternates, except country and
  // genre pages: their written content is English, other languages are noindex templates.
  const pageEntries = [];
  const englishOnly = (base) => /^\/(countries|genres)\/[^/]+$/.test(base);
  for (const base of pagePaths.sort()) {
    if (englishOnly(base)) {
      pageEntries.push(`  <url>\n    <loc>${escapeXml(SITE_URL + base)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`);
      continue;
    }
    const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${escapeXml(SITE_URL + localizePath(base, l))}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(SITE_URL + base)}"/>`)
      .join('\n');
    for (const l of LANGS) {
      pageEntries.push(`  <url>\n    <loc>${escapeXml(SITE_URL + localizePath(base, l))}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`);
    }
  }
  writeFileSync(
    path.join(DIST, 'sitemap-pages.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pageEntries.join('\n')}\n</urlset>\n`,
  );
  const sitemapFiles = ['sitemap-pages.xml'];
  const blogModified = new Map(BLOG_POSTS.map((p) => [`/blog/${p.slug}`, p.dateModified ?? p.datePublished]));
  const newestPost = [...blogModified.values()].sort().at(-1) ?? lastmod;
  writeFileSync(
    path.join(DIST, 'sitemap-blog.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${blogPaths
      .map((p) => `  <url><loc>${escapeXml(SITE_URL + p)}</loc><lastmod>${blogModified.get(p) ?? newestPost}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  );
  sitemapFiles.push('sitemap-blog.xml');
  writeSitemap('sitemap-info.xml', ENGLISH_ONLY_ROUTES, lastmod);
  sitemapFiles.push('sitemap-info.xml');
  // Station pages are noindex (directory data, little original text), so they get no sitemap.
  writeFileSync(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapFiles
      .map((f) => `  <sitemap><loc>${SITE_URL}/${f}</loc><lastmod>${lastmod}</lastmod></sitemap>`)
      .join('\n')}\n</sitemapindex>\n`,
  );

  rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
  const seededCountries = [...byCountry.values()].filter((l) => l.length).length;
  const emptyGenres = GENRES.filter((g) => !(byGenre.get(g.slug) ?? []).length).map((g) => g.slug);
  console.log(
    `prerender: ${pagePaths.length} pages x ${LANGS.length} languages, ${blogPaths.length} blog pages, ${stationPaths.length} station pages, ${redirects} duplicate redirects, 404.html` +
      ` (${seededCountries}/${COUNTRY_CODES.length} countries with stations` +
      `${emptyGenres.length && !apiDown ? `; genres with no stations: ${emptyGenres.join(', ')}` : ''})`,
  );
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
