import { BookOpen, Globe2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import { SEOHead } from '@/components/SEOHead';
import { GuideContent } from '@/components/GuideContent';
import { LocalizedLink as Link, useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';

const EN_DESCRIPTION =
  'What CartoFM is, how to use the radio globe, and where to start: country radio guides, genre guides and articles about world radio.';

/** "About CartoFM & guides": the written introduction to the site, reached from the menu. */
const GuidePage = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);
  const title = `${t('home.learnMore')} – CartoFM`;
  const description = lang === 'en' ? EN_DESCRIPTION : copy.whoDescription;
  const path = localizePath('/guide', lang);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={title}
        description={description}
        jsonLd={graph(
          webPageLd('WebPage', { name: title, description, path }),
          breadcrumbLd([{ name: t('nav.home'), path: localizePath('/', lang) }, { name: t('home.learnMore'), path }]),
        )}
      />

      <div className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
          <h1 className="text-lg font-bold text-foreground flex-1 min-w-0">{t('home.learnMore')}</h1>
          <Link
            to="/"
            className="glass rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hidden sm:flex items-center gap-1.5 flex-shrink-0"
          >
            <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
            {t('nav.home')}
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-10">
        <GuideContent />
        <p className="flex justify-center">
          <Link
            to="/"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2"
          >
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            {t('nav.home')}
          </Link>
        </p>
      </div>

      <SiteFooter />
    </div>
  );
};

export default GuidePage;
