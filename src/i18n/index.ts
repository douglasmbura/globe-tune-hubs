import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { translations } from './translations';
import { RTL_LANGUAGES } from '@/config/site';
import { DEFAULT_LANG, LANG_STORAGE_KEY, isLang, isLocalizable, splitLang } from './locales';

/** Keep <html lang> and dir in sync with the active language (screen readers, search engines, RTL). */
const syncDocumentLanguage = (lng: string | undefined) => {
  if (typeof document === 'undefined' || !lng) return;
  const base = lng.split('-')[0];
  document.documentElement.lang = base === 'zh' ? 'zh-Hans' : base;
  document.documentElement.dir = RTL_LANGUAGES.has(base) ? 'rtl' : 'ltr';
};

i18n.on('languageChanged', syncDocumentLanguage);

/**
 * Pages in every language take their language from the URL (/fr/...), so what a
 * visitor sees always matches the canonical URL. Station pages (English URLs)
 * use the visitor's saved choice.
 */
const initialLanguage = (): string => {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const path = window.location.pathname;
  if (isLocalizable(path)) return splitLang(path).lang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) ?? undefined;
    return isLang(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: translations,
    lng: initialLanguage(),
    fallbackLng: 'en',
    supportedLngs: Object.keys(translations),
    nonExplicitSupportedLngs: true,
    interpolation: {
      escapeValue: false,
    },
  })
  .then(() => syncDocumentLanguage(i18n.resolvedLanguage));

export default i18n;
