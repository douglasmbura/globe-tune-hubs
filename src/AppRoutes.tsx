import { Suspense, useEffect, type ReactNode } from 'react';
import { Routes, Route } from 'react-router-dom';
import i18n from '@/i18n';
import { DEFAULT_LANG, LANGS, LANG_STORAGE_KEY, isLang, type Lang } from '@/i18n/locales';
import { Index, CountryPage, GenrePage, StationPage, BlogPage, WhoWeAre, GuidePage, TermsOfService, PrivacyPolicy, FaqPage, ContactPage, NotFound } from './lazyPages';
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
    <Route path="guide" element={<GuidePage />} />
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

/** Station and blog pages are English URLs; the interface follows the visitor's saved language. */
const useSavedLanguage = () => {
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isLang(saved ?? undefined) && saved !== i18n.resolvedLanguage) void i18n.changeLanguage(saved!);
    } catch {
      // storage unavailable
    }
  }, []);
};

const StationRoute = () => {
  useSavedLanguage();
  return <StationPage />;
};

const EnglishOnlyRoute = ({ children }: { children: ReactNode }) => {
  useSavedLanguage();
  return <>{children}</>;
};

/** Route table shared by the browser app and the build-time prerenderer. */
export const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen" />}>
    <Routes>
      <Route path="/stations/:stationSlug" element={<StationRoute />} />
      <Route path="/blog" element={<EnglishOnlyRoute><BlogPage /></EnglishOnlyRoute>} />
      <Route path="/blog/:slug" element={<EnglishOnlyRoute><BlogPage /></EnglishOnlyRoute>} />
      <Route path="/faq" element={<EnglishOnlyRoute><FaqPage /></EnglishOnlyRoute>} />
      <Route path="/contact" element={<EnglishOnlyRoute><ContactPage /></EnglishOnlyRoute>} />
      {LANGS.filter((l) => l !== DEFAULT_LANG).map((l) => (
        <Route key={l} path={`/${l}/*`} element={<LanguageRoutes lang={l} />} />
      ))}
      <Route path="/*" element={<LanguageRoutes lang={DEFAULT_LANG} />} />
    </Routes>
  </Suspense>
);
