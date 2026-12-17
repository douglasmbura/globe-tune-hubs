import { m } from 'framer-motion';
import { Shield } from 'lucide-react';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';
import { useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';
import { PrivacySettingsButton } from '@/components/PrivacySettingsButton';
import { CONTACT_EMAIL } from '@/config/site';

const AD_LINKS = [
  { href: 'https://adssettings.google.com/', label: 'Google Ads Settings (adssettings.google.com)' },
  { href: 'https://policies.google.com/technologies/partner-sites', label: 'policies.google.com/technologies/partner-sites' },
  { href: 'https://www.aboutads.info/choices/', label: 'aboutads.info/choices' },
  { href: 'https://www.youronlinechoices.eu/', label: 'youronlinechoices.eu' },
];

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);

  const sections: { title: string; text: string; id?: string }[] = [
    { title: t('privacy.collect'), text: t('privacy.collectText') },
    { title: t('privacy.use'), text: t('privacy.useText') },
    { title: t('privacy.thirdParty'), text: t('privacy.thirdPartyText') },
    { title: t('privacy.cookies'), text: t('privacy.cookiesText') },
    { title: t('privacy.ads'), text: t('privacy.adsText'), id: 'advertising' },
    { title: t('privacy.consent'), text: t('privacy.consentText'), id: 'your-choices' },
    { title: t('privacy.security'), text: t('privacy.securityText') },
    { title: t('privacy.contact'), text: t('privacy.contactText'), id: 'contact' },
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
        <m.div initial={false} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-4 md:p-6 space-y-5 md:space-y-6 text-sm text-muted-foreground leading-relaxed">
          {sections.map((section, i) => (
            <section key={i} id={section.id}>
              <h2 className="text-base font-semibold text-foreground mb-2">{section.title}</h2>
              <p>{section.text}</p>
              {section.id === 'advertising' && (
                <>
                  <h3 className="text-sm font-medium text-foreground mt-3 mb-1">{t('privacy.adsLinks')}</h3>
                  <ul className="list-disc ps-5 space-y-1">
                    {AD_LINKS.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-words">{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {section.id === 'contact' && (
                <p className="mt-2">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>
                </p>
              )}
              {section.id === 'your-choices' && (
                <PrivacySettingsButton className="mt-3 inline-flex items-center rounded-md border border-border/50 px-3 py-1.5 text-sm text-foreground hover:bg-muted/40" />
              )}
            </section>
          ))}
          <p className="text-xs text-muted-foreground/60 pt-4 border-t border-border/30">{t('privacy.lastUpdated')}</p>
        </m.div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default PrivacyPolicy;
