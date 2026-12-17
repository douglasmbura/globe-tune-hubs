import { lazy, type ComponentType } from 'react';
import { DEFAULT_LANG, LANGS } from '@/i18n/locales';
import IndexPage from './pages/Index';

/**
 * Each page is its own chunk, so the globe page does not download country, genre,
 * station and legal page code (and their copy) up front. The globe page itself stays in
 * the main bundle: it is the landing page, and its station request and three.js download
 * should start the moment the main script runs, not one round trip later.
 */
type PageModule = { default: ComponentType };

const page = (load: () => Promise<PageModule>) => {
  let pending: Promise<PageModule> | null = null;
  const preload = () => (pending ??= load());
  return Object.assign(lazy(preload), { preload });
};

export const Index = Object.assign(IndexPage, { preload: () => Promise.resolve({ default: IndexPage }) });
export const CountryPage = page(() => import('./pages/CountryPage'));
export const GenrePage = page(() => import('./pages/GenrePage'));
export const StationPage = page(() => import('./pages/StationPage'));
export const BlogPage = page(() => import('./pages/BlogPage'));
export const WhoWeAre = page(() => import('./pages/WhoWeAre'));
export const GuidePage = page(() => import('./pages/GuidePage'));
export const TermsOfService = page(() => import('./pages/TermsOfService'));
export const PrivacyPolicy = page(() => import('./pages/PrivacyPolicy'));
export const NotFound = page(() => import('./pages/NotFound'));
export const FaqPage = page(() => import('./pages/FaqPage'));
export const ContactPage = page(() => import('./pages/ContactPage'));

const ALL = [Index, CountryPage, GenrePage, StationPage, BlogPage, WhoWeAre, GuidePage, TermsOfService, PrivacyPolicy, FaqPage, ContactPage, NotFound];

/** The page component a URL renders, mirroring the route table in AppRoutes. */
const pageFor = (pathname: string) => {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'stations' && parts.length === 2) return StationPage;
  if (parts[0] === 'blog' && parts.length <= 2) return BlogPage;
  if (parts.length === 1 && parts[0] === 'faq') return FaqPage;
  if (parts.length === 1 && parts[0] === 'contact') return ContactPage;
  if (parts.length && parts[0] !== DEFAULT_LANG && (LANGS as readonly string[]).includes(parts[0])) parts.shift();
  const [first, ...rest] = parts;
  if (!first) return Index;
  if (first === 'countries' && rest.length <= 1) return CountryPage;
  if (first === 'genres' && rest.length <= 1) return GenrePage;
  if (rest.length === 0 && first === 'who-we-are') return WhoWeAre;
  if (rest.length === 0 && first === 'guide') return GuidePage;
  if (rest.length === 0 && first === 'terms') return TermsOfService;
  if (rest.length === 0 && first === 'privacy') return PrivacyPolicy;
  return NotFound;
};

export const isGlobePage = (pathname: string) => pageFor(pathname) === Index;

/**
 * Load the current URL's page before the first render, so the prerendered HTML stays on
 * screen until the real page replaces it (no blank Suspense flash).
 */
export const preloadPage = (pathname: string) => pageFor(pathname).preload();

/**
 * Fetch the other pages well after load, so in-app navigation is instant without competing
 * with the globe, the texture and the station list for bandwidth.
 */
export const prefetchOtherPages = () => {
  const run = () => ALL.forEach((p) => void p.preload().catch(() => undefined));
  const schedule = () =>
    setTimeout(() => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 10000 });
      else run();
    }, 5000);
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
};
