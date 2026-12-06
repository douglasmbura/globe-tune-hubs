import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';
import { useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);

  const sections = [
    { title: t('privacy.collect'), text: t('privacy.collectText') },
    { title: t('privacy.use'), text: t('privacy.useText') },
    { title: t('privacy.thirdParty'), text: t('privacy.thirdPartyText') },
    { title: t('privacy.cookies'), text: t('privacy.cookiesText') },
    { title: t('privacy.security'), text: t('privacy.securityText') },
    { title: t('privacy.contact'), text: t('privacy.contactText') },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={copy.privacyTitle}
        description={copy.privacyDescription}
        jsonLd={graph(
          webPageLd('WebPage', { name: copy.privacyTitle, description: copy.privacyDescription, path: localizePath('/privacy', lang) }),
          breadcrumbLd([{ name: t('nav.home'), path: localizePath('/', lang) }, { name: t('menu.privacy'), path: localizePath('/privacy', lang) }]),
        )}
      />

      <div className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <Shield className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold text-foreground">{t('privacy.title')}</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-3 md:px-4 py-5 md:py-8">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-4 md:p-6 space-y-5 md:space-y-6 text-sm text-muted-foreground leading-relaxed">
          {sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-base font-semibold text-foreground mb-2">{section.title}</h2>
              <p>{section.text}</p>
            </div>
          ))}
          <p className="text-xs text-muted-foreground/60 pt-4 border-t border-border/30">{t('privacy.lastUpdated')}</p>
        </motion.div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default PrivacyPolicy;
