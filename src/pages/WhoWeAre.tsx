import { m } from 'framer-motion';
import { Radio, Users, Headphones, Globe } from 'lucide-react';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import { SEOHead } from '@/components/SEOHead';
import { useTranslation } from 'react-i18next';
import { useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '@/config/site';

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

/** Longer English sections: how the site works, sources, editorial standards and funding. */
const AboutDetails = () => (
  <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
    <section className="glass rounded-xl p-4 md:p-6 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">Why we built CartoFM</h2>
      <p>
        Radio is still the most widely used medium on Earth. It reaches villages without internet, carries news in languages
        that television ignores, and plays music that never makes it onto global streaming charts. Yet most radio apps are
        built like phone books: you have to know a station&apos;s name before you can find it.
      </p>
      <p>
        CartoFM turns that around. Instead of a search box, you get the planet. Spin the globe, stop over a city you have never
        visited, and hear what people there are listening to right now. We built it for curious listeners, language learners,
        people living far from home, and anyone who wants their music to come from somewhere other than an algorithm.
      </p>
    </section>

    <section className="glass rounded-xl p-4 md:p-6 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">Where our station data comes from</h2>
      <p>
        Station names, stream addresses, tags and locations come from{' '}
        <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer" className={linkClass}>Radio Browser</a>,
        an open, community-maintained directory of internet radio whose data is in the public domain. Radio Browser tests streams
        regularly, and CartoFM only shows stations that passed their most recent check.
      </p>
      <p>On top of that data, we do our own work so the directory is easier and more pleasant to use:</p>
      <ul className="list-disc ps-5 space-y-1.5">
        <li>We merge duplicate listings of the same station so each one appears once.</li>
        <li>We place stations that have no coordinates near their city, region or country, so every station can be found on the globe.</li>
        <li>We group stations into countries and more than thirty genres, ordered by how many people listen to them.</li>
        <li>We never host, record or alter broadcasts. When you press play, your browser connects straight to the station.</li>
      </ul>
    </section>

    <section className="glass rounded-xl p-4 md:p-6 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">Our guides and articles</h2>
      <p>
        Everything you read on CartoFM, from the{' '}
        <Link to="/countries" className={linkClass}>country radio guides</Link> and{' '}
        <Link to="/genres" className={linkClass}>genre guides</Link> to the articles on our{' '}
        <Link to="/blog" className={linkClass}>blog</Link>, is original writing published by the CartoFM team. Each piece is researched using
        broadcasters&apos; own websites, regulators&apos; published information and reputable reference works, and is reviewed
        before it goes live.
      </p>
      <p>
        We do not accept payment for listings, placement or reviews, and station order is based only on listener numbers. If you
        spot a mistake, please tell us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>: we correct errors promptly and update the
        date on the page.
      </p>
    </section>

    <section className="glass rounded-xl p-4 md:p-6 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">How CartoFM is funded</h2>
      <p>
        CartoFM is free, has no paywall and needs no account. Running the site is paid for by advertising served by Google AdSense.
        Ads are always clearly separated from our content, and you can control how they use cookies from the{' '}
        <Link to="/privacy" className={linkClass}>privacy policy</Link>.
      </p>
    </section>

    <section className="glass rounded-xl p-4 md:p-6 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">Get in touch</h2>
      <p>
        Questions, ideas or a station listing to fix? Read the <Link to="/faq" className={linkClass}>FAQ</Link> or visit our{' '}
        <Link to="/contact" className={linkClass}>contact page</Link>. We read every message.
      </p>
    </section>
  </div>
);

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
        <m.div initial={false} animate={{ opacity: 1, y: 0 }} className="space-y-6">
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
        </m.div>
        {lang === 'en' && <AboutDetails />}
      </div>
      <SiteFooter />
    </div>
  );
};

export default WhoWeAre;
