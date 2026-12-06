import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import i18n from '@/i18n';
import { DEFAULT_LANG, LANGS, LANG_STORAGE_KEY, isLang, type Lang } from '@/i18n/locales';
import Index from './pages/Index';
import CountryPage from './pages/CountryPage';
import GenrePage from './pages/GenrePage';
import StationPage from './pages/StationPage';
import WhoWeAre from './pages/WhoWeAre';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import { LanguageSuggestion } from '@/components/LanguageSuggestion';

/**
 * The URL decides the language. i18n starts in the URL's language (see i18n/index.ts
 * and entry-server.tsx); this keeps it in sync on back/forward navigation.
 */
const useUrlLanguage = (lang: Lang) => {
  useEffect(() => {
    if (i18n.resolvedLanguage !== lang) void i18n.changeLanguage(lang);
  }, [lang]);
};

/** Pages that exist in every language. */
const localizedRoutes = (
  <>
    <Route index element={<Index />} />
    <Route path="countries" element={<CountryPage />} />
    <Route path="countries/:countryCode" element={<CountryPage />} />
    <Route path="genres" element={<GenrePage />} />
    <Route path="genres/:genreSlug" element={<GenrePage />} />
    <Route path="who-we-are" element={<WhoWeAre />} />
    <Route path="terms" element={<TermsOfService />} />
    <Route path="privacy" element={<PrivacyPolicy />} />
    {/* ADD LOCALIZED ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </>
);

const LanguageRoutes = ({ lang }: { lang: Lang }) => {
  useUrlLanguage(lang);
  return (
    <>
      {lang === DEFAULT_LANG && <LanguageSuggestion />}
      <Routes>{localizedRoutes}</Routes>
    </>
  );
};

/** Station pages are English URLs; the interface follows the visitor's saved language. */
const StationRoute = () => {
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved ?? undefined) && saved !== i18n.resolvedLanguage) void i18n.changeLanguage(saved!);
    } catch {
      // storage unavailable
    }
  }, []);
  return <StationPage />;
};

/** Route table shared by the browser app and the build-time prerenderer. */
export const AppRoutes = () => (
  <Routes>
    <Route path="/stations/:stationSlug" element={<StationRoute />} />
    {LANGS.filter((l) => l !== DEFAULT_LANG).map((l) => (
      <Route key={l} path={`/${l}/*`} element={<LanguageRoutes lang={l} />} />
    ))}
    <Route path="/*" element={<LanguageRoutes lang={DEFAULT_LANG} />} />
  </Routes>
);
