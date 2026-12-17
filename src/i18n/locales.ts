/**
 * Language-prefixed URLs. English lives at the root (/countries/KE); every other
 * language gets a prefix (/fr/countries/KE). Station and blog pages are English-only.
 */
export const LANGS = ['en', 'fr', 'es', 'de', 'sw', 'zh', 'ru', 'hi', 'ar', 'pt', 'id'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const HREFLANG: Record<Lang, string> = {
  en: 'en', fr: 'fr', es: 'es', de: 'de', sw: 'sw', zh: 'zh-Hans', ru: 'ru', hi: 'hi', ar: 'ar', pt: 'pt', id: 'id',
};

export const isLang = (value: string | undefined): value is Lang => !!value && (LANGS as readonly string[]).includes(value);

/** Help pages written in English only (like the blog). */
export const ENGLISH_ONLY_PAGES = new Set(['/faq', '/contact']);

/** Paths that exist in every language. */
export const isLocalizable = (path: string): boolean =>
  !path.startsWith('/stations/') && path !== '/blog' && !path.startsWith('/blog/') && !ENGLISH_ONLY_PAGES.has(path);

/** Split "/fr/countries/KE" into { lang: 'fr', path: '/countries/KE' }. */
export const splitLang = (pathname: string): { lang: Lang; path: string } => {
  const m = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
  if (m && isLang(m[1]) && m[1] !== DEFAULT_LANG) return { lang: m[1], path: m[2] || '/' };
  return { lang: DEFAULT_LANG, path: pathname || '/' };
};

/** The URL of `path` in `lang` ("/countries" + "fr" -> "/fr/countries"). */
export const localizePath = (path: string, lang: string): string => {
  if (!isLang(lang) || lang === DEFAULT_LANG || !path.startsWith('/') || !isLocalizable(path)) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
};

export const LANG_STORAGE_KEY = 'cartofm-language';
