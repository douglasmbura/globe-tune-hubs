// Shared list of public, indexable routes. Used by the sitemap generator.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Country codes, read from src/data/countries.ts so there is one source of truth. */
export const readCountryCodes = () => {
  const src = readFileSync(path.join(root, 'src/data/countries.ts'), 'utf8');
  const block = src.slice(src.indexOf('COUNTRY_CODES = ['), src.indexOf('] as const'));
  return [...block.matchAll(/'([A-Z]{2})'/g)].map((m) => m[1]);
};

/** Genre slugs, read from src/data/genres.ts. */
export const readGenreSlugs = () => {
  const src = readFileSync(path.join(root, 'src/data/genres.ts'), 'utf8');
  return [...src.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
};

/** Blog post slugs, read from src/data/blogPosts.ts. */
export const readBlogSlugs = () => {
  const src = readFileSync(path.join(root, 'src/data/blogPosts.ts'), 'utf8');
  return [...src.matchAll(/^    slug: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
};

/** Languages and their hreflang codes, read from src/i18n/locales.ts. English is first and unprefixed. */
export const readLangs = () => {
  const src = readFileSync(path.join(root, 'src/i18n/locales.ts'), 'utf8');
  const langs = [...src.match(/LANGS = \[([^\]]+)\]/)[1].matchAll(/'([a-z]{2})'/g)].map((m) => m[1]);
  const block = src.slice(src.indexOf('HREFLANG'), src.indexOf('};', src.indexOf('HREFLANG')));
  const hreflang = Object.fromEntries([...block.matchAll(/([a-z]{2}): '([A-Za-z-]+)'/g)].map((m) => [m[1], m[2]]));
  return langs.map((code) => ({ code, hreflang: hreflang[code] ?? code }));
};

/**
 * Pages that are translated and indexable in every language. Country and genre guides are
 * written in English only, so their other language versions are noindex and stay out.
 */
const TRANSLATED_PAGES = ['/', '/countries', '/genres', '/guide', '/who-we-are', '/terms', '/privacy'];

/** "/countries" in "fr" -> "/fr/countries"; the home page is "/fr". Mirrors localizePath. */
const localize = (p, lang) => (lang === 'en' ? p : p === '/' ? `/${lang}` : `/${lang}${p}`);

/** hreflang alternates for a translated page, the same set the page's own head carries. */
const alternatesFor = (p) => [
  ...readLangs().map(({ code, hreflang }) => ({ hreflang, path: localize(p, code) })),
  { hreflang: 'x-default', path: p },
];

/** English routes plus every other language version of the translated pages, with their alternates. */
export const getRoutes = () =>
  getEnglishRoutes().flatMap((route) => {
    if (!TRANSLATED_PAGES.includes(route.path)) return [route];
    const alternates = alternatesFor(route.path);
    return readLangs().map(({ code }) => ({ ...route, path: localize(route.path, code), alternates }));
  });

const getEnglishRoutes = () => [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/countries', changefreq: 'daily', priority: '0.9' },
  ...readCountryCodes().map((code) => ({ path: `/countries/${code}`, changefreq: 'daily', priority: '0.8' })),
  { path: '/genres', changefreq: 'weekly', priority: '0.8' },
  ...readGenreSlugs().map((slug) => ({ path: `/genres/${slug}`, changefreq: 'daily', priority: '0.7' })),
  { path: '/blog', changefreq: 'weekly', priority: '0.7' },
  ...readBlogSlugs().map((slug) => ({ path: `/blog/${slug}`, changefreq: 'monthly', priority: '0.6' })),
  { path: '/guide', changefreq: 'monthly', priority: '0.6' },
  { path: '/who-we-are', changefreq: 'monthly', priority: '0.5' },
  { path: '/faq', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms', changefreq: 'yearly', priority: '0.2' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.2' },
];

export { root };
