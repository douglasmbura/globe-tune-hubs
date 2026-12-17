import { Link } from 'react-router-dom';
import { Mail, Radio, ShieldCheck, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { GlobalPlayerBar } from '@/components/GlobalPlayerBar';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';
import { CONTACT_EMAIL } from '@/config/site';
import { breadcrumbLd, graph, organizationLd, webPageLd } from '@/lib/structuredData';

const TITLE = 'Contact CartoFM – Feedback, Station Listings and Privacy Requests';
const DESCRIPTION =
  'Get in touch with the CartoFM team: send feedback, report a broken station, ask for a listing to be changed or removed, or make a privacy request.';

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

const REASONS = [
  {
    icon: MessageSquare,
    title: 'Feedback and ideas',
    text: 'Tell us what you like, what is confusing, or which feature you would like next. We read every message, and many of the site\'s features started as a listener\'s suggestion.',
  },
  {
    icon: Radio,
    title: 'Station owners and broadcasters',
    text: 'If you run a station and want its listing corrected, its logo updated or the listing removed, write to us from an address at your station\'s domain and include the station\'s CartoFM link. We usually act within a few working days.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy and legal requests',
    text: 'For questions about data, cookies or advertising, or for any copyright or legal notice, email us with "Privacy" or "Legal" in the subject line.',
  },
];

const ContactPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        jsonLd={graph(
          organizationLd(),
          webPageLd('WebPage', { name: TITLE, description: DESCRIPTION, path: '/contact' }, { '@type': 'ContactPage' }),
          breadcrumbLd([{ name: t('nav.home'), path: '/' }, { name: 'Contact', path: '/contact' }]),
        )}
      />
      <header className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
          <p className="text-lg font-bold text-foreground">Contact</p>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-3 md:px-4 py-6 md:py-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Contact us</h1>
        <p className="text-muted-foreground leading-relaxed">
          CartoFM is run by a small, independent team. The best way to reach us is by email at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>. We aim to reply within three working days.
        </p>

        <div className="space-y-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <section key={title} className="glass rounded-xl p-4 md:p-5 border border-border/20 flex gap-3">
              <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-semibold text-foreground mb-1">{title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="glass rounded-xl p-4 md:p-5 border border-border/20">
          <h2 className="font-semibold text-foreground mb-2">Before you write</h2>
          <ul className="list-disc ps-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
            <li>
              A station will not play? Most streams come back within minutes. Our{' '}
              <Link to="/faq" className={linkClass}>FAQ</Link> and{' '}
              <Link to="/blog/online-radio-streaming-tips" className={linkClass}>streaming tips</Link> cover the common causes.
            </li>
            <li>
              Wrong name, tags or location? Station data comes from the open{' '}
              <a href="https://www.radio-browser.info/" className={linkClass} target="_blank" rel="noopener noreferrer">Radio Browser</a>{' '}
              directory. Fixing it there corrects it on CartoFM and on every other app that uses the directory.
            </li>
            <li>
              Questions about cookies and ads? See our <Link to="/privacy" className={linkClass}>privacy policy</Link> and{' '}
              <Link to="/terms" className={linkClass}>terms of service</Link>.
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

export default ContactPage;
