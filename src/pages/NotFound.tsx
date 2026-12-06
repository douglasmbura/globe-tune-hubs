import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useTranslation } from 'react-i18next';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title={`${t('notFound.title')} – CartoFM`}
        description="This page does not exist. Browse live radio stations by country on CartoFM."
        noindex
      />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center">
          <p className="mb-2 text-5xl font-bold text-foreground">404</p>
          <h1 className="mb-6 text-xl text-muted-foreground">{t('notFound.title')}</h1>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/" className="text-primary underline hover:text-primary/90">{t('notFound.home')}</Link>
            <Link to="/countries" className="text-primary underline hover:text-primary/90">{t('menu.countries')}</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default NotFound;
