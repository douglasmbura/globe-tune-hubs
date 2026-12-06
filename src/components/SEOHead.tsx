import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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

type JsonLd = Record<string, unknown>;

interface SEOHeadProps {
  title: string;
  description: string;
  /** One or more JSON-LD objects for this page. */
  jsonLd?: JsonLd | JsonLd[];
  ogType?: string;
  ogImage?: string;
  /** Overrides the canonical path (defaults to the current pathname). */
  canonicalPath?: string;
  /** Mark the page as not indexable (soft 404s, empty results). */
  noindex?: boolean;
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
 * hreflang is intentionally not emitted: every language currently shares the
 * same URL, and pointing several hreflang values at one URL is invalid.
 * Add it back once localized URLs (/fr/…, /es/…) exist.
 */
export const SEOHead = ({
  title,
  description,
  jsonLd,
  ogType = 'website',
  ogImage = OG_IMAGE,
  canonicalPath,
  noindex = false,
}: SEOHeadProps) => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const canonicalUrl = absoluteUrl(canonicalPath ?? location.pathname);
  const lang = (i18n.resolvedLanguage || 'en').split('-')[0];
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';
  const robots = noindex ? NOT_INDEXABLE : INDEXABLE;
  const ogLocale = OG_LOCALES[lang] ?? 'en_US';

  // During prerendering, effects never run: hand the tags to the server renderer instead.
  const collector = useHeadCollector();
  if (collector) {
    collector.data = { title, description, canonicalUrl, robots, ogType, ogImage, ogLocale, jsonLd: jsonLdText };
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
  }, [title, description, canonicalUrl, jsonLdText, ogType, ogImage, robots, ogLocale]);

  return null;
};
