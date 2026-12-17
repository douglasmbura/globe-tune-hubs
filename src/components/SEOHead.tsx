import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_IMAGE,
  OG_LOCALES,
  SITE_NAME,
  TWITTER_HANDLE,
  absoluteUrl,
} from '@/config/site';
import { useHeadCollector } from '@/lib/headContext';
import { HREFLANG, LANGS, isLocalizable, localizePath, splitLang } from '@/i18n/locales';

type JsonLd = Record<string, unknown>;

interface SEOHeadProps {
  title: string;
  description: string;
  /** One or more JSON-LD objects for this page. */
  jsonLd?: JsonLd | JsonLd[];
  ogType?: string;
  ogImage?: string;
  /** Overrides the canonical path, without language prefix (defaults to the current path). */
  canonicalPath?: string;
  /** Mark the page as not indexable (soft 404s, empty results). */
  noindex?: boolean;
  /**
   * The page's written content exists in English only (other languages show translated
   * templates). The English page is indexable without hreflang alternates; the other
   * language versions stay usable but are marked noindex so they do not count as thin,
   * near-duplicate pages.
   */
  englishOnlyContent?: boolean;
}

const INDEXABLE = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOT_INDEXABLE = 'noindex, follow';

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
};

/**
 * Keeps document head tags in sync with the current route.
 *
 * Pages that exist in every language get reciprocal hreflang links for all 11
 * languages plus x-default (English). Station pages are English-only.
 */
export const SEOHead = ({
  title,
  description,
  jsonLd,
  ogType = 'website',
  ogImage = OG_IMAGE,
  canonicalPath,
  noindex: noindexProp = false,
  englishOnlyContent = false,
}: SEOHeadProps) => {
  const location = useLocation();
  const urlParts = splitLang(location.pathname);
  const basePath = canonicalPath ?? urlParts.path;
  const localized = isLocalizable(basePath);
  // Localized pages take their language from the URL; station pages are English documents.
  const lang = localized ? urlParts.lang : 'en';
  const noindex = noindexProp || (englishOnlyContent && lang !== 'en');
  const canonicalUrl = absoluteUrl(localizePath(basePath, lang));
  const alternates = localized && !noindex && !englishOnlyContent
    ? [
        ...LANGS.map((l) => ({ hreflang: HREFLANG[l], href: absoluteUrl(localizePath(basePath, l)) })),
        { hreflang: 'x-default', href: absoluteUrl(basePath) },
      ]
    : [];
  const alternatesKey = alternates.map((a) => a.href).join('|');
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';
  const robots = noindex ? NOT_INDEXABLE : INDEXABLE;
  const ogLocale = OG_LOCALES[lang] ?? 'en_US';

  // During prerendering, effects never run: hand the tags to the server renderer instead.
  const collector = useHeadCollector();
  if (collector) {
    collector.data = { title, description, canonicalUrl, robots, ogType, ogImage, ogLocale, jsonLd: jsonLdText, lang, alternates };
  }

  useEffect(() => {
    document.title = title;

    setMeta('name', 'description', description);
    setMeta('name', 'robots', robots);

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', ogLocale);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage);
    setMeta('name', 'twitter:site', TWITTER_HANDLE);

    setLink('canonical', canonicalUrl);
    // Ads load only on indexable pages with real content (see index.html).
    (window as Window & { cartofmMaybeLoadAds?: () => void }).cartofmMaybeLoadAds?.();

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const a of alternates) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = a.hreflang;
      link.href = a.href;
      document.head.appendChild(link);
    }

    document.getElementById('page-jsonld')?.remove();
    if (jsonLdText) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'page-jsonld';
      script.textContent = jsonLdText;
      document.head.appendChild(script);
    }

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('name', 'description', DEFAULT_DESCRIPTION);
      document.getElementById('page-jsonld')?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- alternates is derived from alternatesKey
  }, [title, description, canonicalUrl, jsonLdText, ogType, ogImage, robots, ogLocale, alternatesKey]);

  return null;
};
