import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { translations } from './translations';
import { RTL_LANGUAGES } from '@/config/site';

/** Keep <html lang> and dir in sync with the active language (screen readers, search engines, RTL). */
const syncDocumentLanguage = (lng: string | undefined) => {
  if (typeof document === 'undefined' || !lng) return;
  const base = lng.split('-')[0];
  document.documentElement.lang = base === 'zh' ? 'zh-Hans' : base;
  document.documentElement.dir = RTL_LANGUAGES.has(base) ? 'rtl' : 'ltr';
};

i18n.on('languageChanged', syncDocumentLanguage);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: translations,
    fallbackLng: 'en',
    supportedLngs: Object.keys(translations),
    nonExplicitSupportedLngs: true,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'cartofm-language',
    },
  })
  .then(() => syncDocumentLanguage(i18n.resolvedLanguage));

export default i18n;
