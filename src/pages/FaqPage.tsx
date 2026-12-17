import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { GlobalPlayerBar } from '@/components/GlobalPlayerBar';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';
import { RichText } from '@/components/RichText';
import { CONTACT_EMAIL } from '@/config/site';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';

const TITLE = 'Frequently Asked Questions – CartoFM World Radio';
const DESCRIPTION =
  'Answers to common questions about CartoFM: how to listen to live radio from any country, why a station will not play, data use, favourites, and how stations are listed.';

interface Faq {
  q: string;
  /** Paragraphs. Internal links are written as [label](/path). */
  a: string[];
}

interface FaqSection {
  title: string;
  items: Faq[];
}

const FAQ: FaqSection[] = [
  {
    title: 'Listening',
    items: [
      {
        q: 'Is CartoFM free?',
        a: [
          'Yes. Every station on CartoFM is free to listen to, and you do not need an account. The site is paid for by advertising, which is why you may see Google ads on some pages.',
        ],
      },
      {
        q: 'How do I find a station?',
        a: [
          'There are three ways. On the [globe](/), drag to rotate the Earth and stop on any glowing dot: the station under the circle in the middle of the screen is ready to play. If you already know where you want to listen, open the [list of countries](/countries). If you care more about the sound than the place, browse by [genre](/genres), from jazz and classical to news and sports.',
          'Our guide [How to find live radio stations anywhere in the world](/blog/how-to-find-radio-stations-worldwide) walks through each method with examples.',
        ],
      },
      {
        q: 'Why will a station not play?',
        a: [
          'Stations stream from their own servers, so a stream can be offline for maintenance, restarting, or busy. Wait a few seconds and press play again, or pick another station from the same country.',
          'Some broadcasters also limit their streams to listeners in their own country for rights reasons, and some workplace or school networks block audio streaming. Our [streaming tips](/blog/online-radio-streaming-tips) cover the most common fixes.',
        ],
      },
      {
        q: 'Can I listen in the background or with the screen off?',
        a: [
          'On most desktop browsers, yes: playback continues in a background tab. On phones it depends on the browser and the battery saver settings. If audio stops when you lock the screen, keep the browser tab in the foreground or turn off battery optimisation for your browser.',
        ],
      },
      {
        q: 'How much mobile data does live radio use?',
        a: [
          'It depends on the stream quality, which we show on each station page. A 64 kbps stream uses about 29 MB per hour, a 128 kbps stream about 58 MB per hour, and a 320 kbps stream about 144 MB per hour. On mobile data, a station at 64 to 96 kbps in AAC sounds good and goes much further.',
        ],
      },
      {
        q: 'What is the equaliser for?',
        a: [
          'The eight-band equaliser in the player lets you boost or cut bass, mids and treble. Presets such as Bass Boost add weight to music on small speakers, Treble makes speech clearer, and genre presets such as Jazz, Classical and Rock suit those styles. Flat leaves the broadcast exactly as the station sends it.',
        ],
      },
      {
        q: 'How do favourites work?',
        a: [
          'Press the heart next to any station to save it. Favourites are stored only in your browser, on your device, so there is no account and nothing is sent to us. If you clear your browser data or switch device, your favourites will not follow you.',
        ],
      },
    ],
  },
  {
    title: 'Stations and data',
    items: [
      {
        q: 'Where does the station list come from?',
        a: [
          'Station names, stream addresses, tags and locations come from [Radio Browser](https://www.radio-browser.info/), an open, community-maintained directory of internet radio. Radio Browser checks streams regularly and we only show stations whose most recent check passed.',
          'CartoFM adds its own work on top: we remove duplicate listings, place stations that have no coordinates near their city or country so they appear on the globe, and write the country guides, genre guides and articles on this site.',
        ],
      },
      {
        q: 'Does CartoFM host or record any audio?',
        a: [
          'No. When you press play, your browser connects directly to the broadcaster\'s own stream. We do not host, record, re-encode or alter any broadcast, and all programmes remain the property of the stations that make them.',
        ],
      },
      {
        q: 'Why is a station in the wrong place on the globe?',
        a: [
          'About half of the stations in public directories have no exact coordinates. We place those near other stations from the same region, or near the centre of their country, so they can still be found on the globe. A station\'s page and its country page always show the country it is listed under.',
        ],
      },
      {
        q: 'A station is missing, broken or listed wrongly. How do I fix it?',
        a: [
          'Because our list comes from Radio Browser, the quickest permanent fix is to add or correct the station on [radio-browser.info](https://www.radio-browser.info/). Changes reach CartoFM automatically. You can also [contact us](/contact) and we will look into it.',
        ],
      },
      {
        q: 'I run a station and want it removed or changed.',
        a: [
          `Email us at ${CONTACT_EMAIL} from an address at your station's domain, with the station's CartoFM link, and we will update or remove the listing. See our [contact page](/contact) for details.`,
        ],
      },
    ],
  },
  {
    title: 'Privacy and the site',
    items: [
      {
        q: 'What data does CartoFM collect?',
        a: [
          'We use Google Analytics to count page views and plays, and Google AdSense to show ads. Both may use cookies. Visitors in the European Economic Area, the UK and Switzerland are asked for consent before any advertising or analytics cookies are set. The [privacy policy](/privacy) explains everything in detail and links to the settings where you can opt out of personalised ads.',
        ],
      },
      {
        q: 'Which languages is CartoFM available in?',
        a: [
          'The interface, the country and genre directories and our legal pages are available in English, French, Spanish, German, Swahili, Chinese, Russian, Hindi, Arabic, Portuguese and Indonesian. Use the language links at the bottom of any page to switch. Our written guides and articles are currently in English.',
        ],
      },
      {
        q: 'Who makes CartoFM?',
        a: [
          'CartoFM is an independent project built by a small team of radio and music fans. Read more about how we work on our [About page](/who-we-are).',
        ],
      },
    ],
  },
];

/** Answer text without link markup, for structured data. */
const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';

const FaqPage = () => {
  const { t } = useTranslation();
  const all = FAQ.flatMap((s) => s.items);

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        jsonLd={graph(
          webPageLd('WebPage', { name: TITLE, description: DESCRIPTION, path: '/faq' }),
          {
            '@type': 'FAQPage',
            mainEntity: all.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a.map(plainText).join(' ') },
            })),
          },
          breadcrumbLd([{ name: t('nav.home'), path: '/' }, { name: 'FAQ', path: '/faq' }]),
        )}
      />
      <header className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
          <p className="text-lg font-bold text-foreground">FAQ</p>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-3 md:px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Frequently asked questions</h1>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Everything you need to know about listening to world radio on CartoFM. Can&apos;t find your answer?{' '}
          <Link to="/contact" className={linkClass}>Get in touch</Link>.
        </p>
        {FAQ.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-xl font-bold text-foreground mb-4">{section.title}</h2>
            <div className="space-y-4">
              {section.items.map((f) => (
                <article key={f.q} className="glass rounded-xl p-4 md:p-5 border border-border/20">
                  <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                  {f.a.map((p, i) => (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed mt-2 first:mt-0"><RichText text={p} /></p>
                  ))}
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

export default FaqPage;
