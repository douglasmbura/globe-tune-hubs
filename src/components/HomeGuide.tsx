import { Link as RouterLink } from 'react-router-dom';
import { Compass, Headphones, Globe2, BookOpen, Radio, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LocalizedLink as Link, useUrlLang } from '@/components/LocalizedLink';
import { SiteFooter } from '@/components/SiteFooter';
import { POPULAR_COUNTRIES, getCountryName } from '@/data/countries';
import { GENRES, genreName } from '@/data/genres';

const linkClass = 'text-primary underline underline-offset-2 hover:text-primary/80';
const HOME_GENRES = ['jazz', 'classical', 'afrobeats', 'k-pop', 'latin', 'news', 'rock', 'chillout'];

/** Featured articles. Kept here rather than importing the blog, so the globe page bundle stays small. */
const FEATURED_POSTS = [
  { slug: 'how-to-find-radio-stations-worldwide', title: 'How to Find Live Radio Stations Anywhere in the World', description: 'Spin the globe, browse by country, filter by genre and save favourites: a complete guide to discovering world radio.' },
  { slug: 'history-of-radio', title: 'A Short History of Radio: From Marconi to Internet Streaming', description: 'How radio went from crackling Morse code to tens of thousands of live streams.' },
  { slug: 'learn-a-language-with-live-radio', title: 'Learn a Language with Live Radio', description: 'Use free live radio from around the world to train your ear and build vocabulary every day.' },
  { slug: 'african-radio-guide', title: 'A Beginner\'s Guide to African Radio', description: 'The stations, sounds and languages of Nigeria, Ghana, South Africa, Kenya, Senegal, the Congo and more.' },
  { slug: 'how-internet-radio-works', title: 'How Internet Radio Works', description: 'Streams, codecs and bitrates explained, plus how much data an hour of radio really uses.' },
  { slug: 'public-broadcasters-guide', title: 'A Listener\'s Guide to the World\'s Great Public Broadcasters', description: 'BBC, NPR, Radio France, NHK, ABC, ORF and the channels worth discovering from each.' },
];

const STEPS = [
  {
    icon: Compass,
    title: 'Spin the globe',
    text: 'Drag to rotate the Earth and scroll or pinch to zoom. Every glowing dot is a live radio station at its real location, from capital-city broadcasters to village community stations.',
  },
  {
    icon: Headphones,
    title: 'Stop and listen',
    text: 'The station under the circle in the middle of the screen is ready to play. Press play, then keep turning the globe: when you rest on a new station, CartoFM retunes for you, like turning the dial of a world-band radio.',
  },
  {
    icon: Heart,
    title: 'Save what you love',
    text: 'Tap the heart to keep a station in your favourites. They are stored in your own browser, so there is no account to create and nothing to sign up for.',
  },
];

/** English editorial section under the globe: what CartoFM is and where to start. */
const EnglishGuide = () => {
  return (
    <>
      <section aria-labelledby="home-about" className="space-y-4">
        <h2 id="home-about" className="text-2xl md:text-3xl font-bold text-foreground">
          <span className="text-gradient-primary">The world&apos;s radio,</span>{' '}
          <span className="text-gradient-accent">on one globe</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          CartoFM is a free way to listen to live radio from every country on Earth. Instead of scrolling through endless lists, you
          explore a 3D globe where tens of thousands of stations glow at their real locations. Hear the breakfast show in Lagos, a
          jazz station in New Orleans, Bollywood hits from Mumbai or the evening news from Tokyo, all in a few seconds and without an
          account.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Radio is still the most widely used medium in the world. It is where people get local news, hear new music in their own
          language, follow their football club and keep each other company late at night. CartoFM is built to make that whole world
          of sound easy to discover, whether you want to learn a language, stay in touch with home or simply find music you would
          never hear on your usual playlists.
        </p>
      </section>

      <section aria-labelledby="home-how" className="space-y-4">
        <h2 id="home-how" className="text-xl font-bold text-foreground">How it works</h2>
        <ol className="grid gap-3 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="glass rounded-xl p-4 border border-border/20">
              <Icon className="w-5 h-5 text-primary mb-2" aria-hidden="true" />
              <h3 className="font-semibold text-foreground mb-1">{i + 1}. {title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="home-countries" className="space-y-3">
        <h2 id="home-countries" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Globe2 className="w-5 h-5 text-primary" aria-hidden="true" /> Explore radio by country
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Every country has its own radio culture: the public broadcasters, the commercial hit stations, the religious and community
          stations, and the local music that only gets played at home. Our country guides explain how radio works in each place and
          list its most-listened stations. Start with one of the most popular, or{' '}
          <Link to="/countries" className={linkClass}>browse all countries</Link>.
        </p>
        <ul className="flex flex-wrap gap-2">
          {POPULAR_COUNTRIES.map((code) => (
            <li key={code}>
              <Link to={`/countries/${code}`} className="glass rounded-full px-3 py-1.5 text-sm text-foreground hover:bg-muted/50 inline-block">
                {getCountryName(code, 'en')}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="home-genres" className="space-y-3">
        <h2 id="home-genres" className="text-xl font-bold text-foreground flex items-center gap-2">
          <Radio className="w-5 h-5 text-primary" aria-hidden="true" /> Or follow a sound
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Genre guides gather the best stations for a style from every continent, so you can hear how jazz sounds in Paris and in
          Tokyo, or compare Afrobeats stations in Lagos, Accra and London.{' '}
          <Link to="/genres" className={linkClass}>See all genres</Link>.
        </p>
        <ul className="flex flex-wrap gap-2">
          {GENRES.filter((g) => HOME_GENRES.includes(g.slug)).map((g) => (
            <li key={g.slug}>
              <Link to={`/genres/${g.slug}`} className="glass rounded-full px-3 py-1.5 text-sm text-foreground hover:bg-muted/50 inline-block">
                {genreName(g, 'en')}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="home-blog" className="space-y-3">
        <h2 id="home-blog" className="text-xl font-bold text-foreground flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" /> Guides and stories from the blog
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {FEATURED_POSTS.map((p) => (
            <li key={p.slug} className="glass rounded-xl p-4 border border-border/20">
              <h3 className="font-semibold text-foreground leading-snug mb-1">
                <RouterLink to={`/blog/${p.slug}`} className="hover:text-primary">{p.title}</RouterLink>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
            </li>
          ))}
        </ul>
        <p>
          <RouterLink to="/blog" className={linkClass}>Read all articles</RouterLink>
          {' · '}
          <RouterLink to="/faq" className={linkClass}>Frequently asked questions</RouterLink>
          {' · '}
          <Link to="/who-we-are" className={linkClass}>About CartoFM</Link>
        </p>
      </section>
    </>
  );
};

/** Shorter translated section for the other languages. */
const TranslatedGuide = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">{t('whoWeAre.mission')}</h2>
      <p className="text-muted-foreground leading-relaxed">{t('whoWeAre.missionText')}</p>
      <p className="text-muted-foreground leading-relaxed">{t('whoWeAre.whatWeDoText')}</p>
      <h2 className="text-xl font-bold text-foreground">{t('menu.countries')}</h2>
      <p className="text-muted-foreground leading-relaxed">{t('country.browseIntro')}</p>
      <ul className="flex flex-wrap gap-2">
        {POPULAR_COUNTRIES.map((code) => (
          <li key={code}>
            <Link to={`/countries/${code}`} className="glass rounded-full px-3 py-1.5 text-sm text-foreground hover:bg-muted/50 inline-block">
              {getCountryName(code, lang)}
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <Link to="/countries" className={linkClass}>{t('menu.countries')}</Link>
        {' · '}
        <Link to="/genres" className={linkClass}>{t('menu.genres')}</Link>
        {' · '}
        <Link to="/who-we-are" className={linkClass}>{t('menu.whoWeAre')}</Link>
      </p>
    </section>
  );
};

/** Written content below the globe, so the home page explains itself to readers and crawlers. */
export const HomeGuide = () => {
  const lang = useUrlLang();
  return (
    <div id="explore" className="relative z-10 bg-background scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-10">
        {lang === 'en' ? <EnglishGuide /> : <TranslatedGuide />}
      </div>
      <SiteFooter />
      <div className="h-24" aria-hidden="true" />
    </div>
  );
};
