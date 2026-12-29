import { useTranslation } from 'react-i18next';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { SiteFooter } from '@/components/SiteFooter';

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

/**
 * Below the full-screen globe: a short introduction and the site footer, so the home page
 * links to every section and policy page and explains itself to readers and crawlers.
 * The full introduction lives on /guide.
 */
export const HomeFooter = () => {
  const { t } = useTranslation();
  return (
    <div className="relative z-10 bg-background">
      <section aria-labelledby="home-intro" className="max-w-4xl mx-auto px-4 pt-10 space-y-3">
        <h2 id="home-intro" className="text-lg font-semibold text-foreground">{t('whoWeAre.mission')}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{t('whoWeAre.missionText')}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{t('whoWeAre.whatWeDoText')}</p>
        <p className="text-sm">
          <Link to="/guide" className={linkClass}>{t('home.learnMore')}</Link>
          {' · '}
          <Link to="/countries" className={linkClass}>{t('menu.countries')}</Link>
          {' · '}
          <Link to="/genres" className={linkClass}>{t('menu.genres')}</Link>
        </p>
      </section>
      <SiteFooter />
      <div className="h-24" aria-hidden="true" />
    </div>
  );
};
