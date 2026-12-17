import { Link as RouterLink } from 'react-router-dom';
import { LocalizedLink as Link, useBasePath } from '@/components/LocalizedLink';
import { isLocalizable, localizePath } from '@/i18n/locales';
import { languageNames } from '@/i18n/translations';
import { chooseLanguage } from '@/lib/languageChoice';
import { useTranslation } from 'react-i18next';
import { POPULAR_COUNTRIES, getCountryName } from '@/data/countries';
import { GENRES, genreName } from '@/data/genres';
import { PrivacySettingsButton } from '@/components/PrivacySettingsButton';

const FOOTER_GENRES = ['pop', 'rock', 'jazz', 'classical', 'hip-hop', 'afrobeats', 'latin', 'news', 'sports', 'k-pop'];

export const SiteFooter = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || 'en';
  const basePath = useBasePath();

  return (
    <footer className="border-t border-border/30 mt-10">
      <div className="max-w-4xl mx-auto px-4 py-8 grid gap-8 sm:grid-cols-[2fr_1fr_1fr] text-sm">
        <nav aria-labelledby="footer-popular">
          <h2 id="footer-popular" className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            {t('footer.popular')}
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1.5">
            {POPULAR_COUNTRIES.map((code) => (
              <li key={code}>
                <Link to={`/countries/${code}`} className="text-muted-foreground hover:text-foreground transition-colors">
                  {getCountryName(code, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-genres">
          <h2 id="footer-genres" className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            {t('menu.genres')}
          </h2>
          <ul className="space-y-1.5">
            {GENRES.filter((g) => FOOTER_GENRES.includes(g.slug)).map((g) => (
              <li key={g.slug}>
                <Link to={`/genres/${g.slug}`} className="text-muted-foreground hover:text-foreground">{genreName(g, lang)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            {t('footer.explore')}
          </h2>
          <ul className="space-y-1.5">
            <li><Link to="/" className="text-muted-foreground hover:text-foreground">{t('nav.home')}</Link></li>
            <li><Link to="/guide" className="text-muted-foreground hover:text-foreground">{t('home.learnMore')}</Link></li>
            <li><Link to="/countries" className="text-muted-foreground hover:text-foreground">{t('menu.countries')}</Link></li>
            <li><Link to="/genres" className="text-muted-foreground hover:text-foreground">{t('menu.genres')}</Link></li>
            <li><Link to="/blog" className="text-muted-foreground hover:text-foreground">{t('menu.blog')}</Link></li>
            <li><Link to="/who-we-are" className="text-muted-foreground hover:text-foreground">{t('menu.whoWeAre')}</Link></li>
            <li><RouterLink to="/faq" className="text-muted-foreground hover:text-foreground">{t('menu.faq')}</RouterLink></li>
            <li><RouterLink to="/contact" className="text-muted-foreground hover:text-foreground">{t('menu.contact')}</RouterLink></li>
            <li><Link to="/terms" className="text-muted-foreground hover:text-foreground">{t('menu.terms')}</Link></li>
            <li><Link to="/privacy" className="text-muted-foreground hover:text-foreground">{t('menu.privacy')}</Link></li>
            <li><PrivacySettingsButton className="text-muted-foreground hover:text-foreground text-left" /></li>
          </ul>
        </nav>
      </div>
      {isLocalizable(basePath) && (
        <nav aria-label={t('menu.language')} className="max-w-4xl mx-auto px-4 pb-6">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
            {Object.entries(languageNames).map(([code, name]) => (
              <li key={code}>
                <RouterLink
                  to={localizePath(basePath, code)}
                  hrefLang={code}
                  lang={code}
                  onClick={() => chooseLanguage(code)}
                  className={code === lang ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}
                >
                  {name}
                </RouterLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p className="text-center text-xs text-muted-foreground/70 pb-6">© {new Date().getFullYear()} CartoFM</p>
    </footer>
  );
};
