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

export const getRoutes = () => [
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
