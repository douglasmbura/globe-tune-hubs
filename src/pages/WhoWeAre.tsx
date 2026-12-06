import { motion } from 'framer-motion';
import { Radio, Users, Headphones, Globe } from 'lucide-react';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';
import { useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';

const WhoWeAre = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={copy.whoTitle}
        description={copy.whoDescription}
        jsonLd={graph(
          webPageLd('AboutPage', { name: copy.whoTitle, description: copy.whoDescription, path: localizePath('/who-we-are', lang) }),
          breadcrumbLd([{ name: t('nav.home'), path: localizePath('/', lang) }, { name: t('menu.whoWeAre'), path: localizePath('/who-we-are', lang) }]),
        )}
      />

      <div className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <Users className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold">
            <span className="text-gradient-primary">{t('whoWeAre.title').split(' ')[0]}</span>{' '}
            <span className="text-gradient-accent">{t('whoWeAre.title').split(' ').slice(1).join(' ')}</span>
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-3 md:px-4 py-5 md:py-8 space-y-6 md:space-y-8">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex items-center gap-4">
            <img src="/logo-128.png" alt="CartoFM" className="w-16 h-16 rounded-2xl" />
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                <span className="text-gradient-primary">Carto</span>
                <span className="text-gradient-accent">FM</span>
              </h2>
              <p className="text-muted-foreground text-sm">{t('whoWeAre.tagline')}</p>
            </div>
          </div>

          <div className="glass rounded-xl p-4 md:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('whoWeAre.mission')}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t('whoWeAre.missionText')}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Headphones className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('whoWeAre.whatWeDo')}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t('whoWeAre.whatWeDoText')}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">{t('whoWeAre.community')}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t('whoWeAre.communityText')}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default WhoWeAre;
