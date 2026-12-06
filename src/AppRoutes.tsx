import { Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import CountryPage from './pages/CountryPage';
import WhoWeAre from './pages/WhoWeAre';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import GenrePage from './pages/GenrePage';
import StationPage from './pages/StationPage';
import NotFound from './pages/NotFound';

/** Route table shared by the browser app and the build-time prerenderer. */
export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/countries" element={<CountryPage />} />
    <Route path="/countries/:countryCode" element={<CountryPage />} />
    <Route path="/genres" element={<GenrePage />} />
    <Route path="/genres/:genreSlug" element={<GenrePage />} />
    <Route path="/stations/:stationSlug" element={<StationPage />} />
    <Route path="/who-we-are" element={<WhoWeAre />} />
    <Route path="/terms" element={<TermsOfService />} />
    <Route path="/privacy" element={<PrivacyPolicy />} />
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);
