// Writes public/sitemap.xml from the route list. Runs before every build.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { getRoutes, root } from './routes.mjs';

const SITE_URL = 'https://cartofm.com';
const lastmod = new Date().toISOString().slice(0, 10);

const urls = getRoutes()
  .map(
    ({ path: p, changefreq, priority, alternates = [] }) =>
      `  <url>\n    <loc>${SITE_URL}${p}</loc>\n${alternates
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${SITE_URL}${a.path}"/>\n`)
        .join('')}    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;

writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${getRoutes().length} URLs`);
