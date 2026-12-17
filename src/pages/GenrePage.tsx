import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { Loader2, Music, Radio } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { GlobalPlayerBar } from '@/components/GlobalPlayerBar';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';
import { StationRow } from '@/components/StationRow';
import { useGlobalPlayer } from '@/contexts/RadioPlayerContext';
import { GENRES, genreName, getGenre, stationMatchesGenre, type Genre } from '@/data/genres';
import { useUrlLang } from '@/components/LocalizedLink';
import { fill, seoCopy } from '@/i18n/seoContent';
import { localizePath } from '@/i18n/locales';
import { fetchTagStations } from '@/services/radioBrowserApi';
import { absoluteUrl } from '@/config/site';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import NotFound from '@/pages/NotFound';
import { RichText } from '@/components/RichText';
import { GENRE_GUIDES } from '@/data/genreGuides';
import { getCountryName, isKnownCountry } from '@/data/countries';

const GenreListPage = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);
  const GENRE_LIST_TITLE = copy.genresTitle;
  const GENRE_LIST_DESCRIPTION = copy.genresDescription;

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={GENRE_LIST_TITLE}
        description={GENRE_LIST_DESCRIPTION}
        jsonLd={graph(
          webPageLd('CollectionPage', { name: GENRE_LIST_TITLE, description: GENRE_LIST_DESCRIPTION, path: localizePath('/genres', lang) }, {
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: GENRES.length,
              itemListElement: GENRES.map((g, i) => ({
                '@type': 'ListItem', position: i + 1, name: genreName(g, lang), url: absoluteUrl(localizePath(`/genres/${g.slug}`, lang)),
              })),
            },
          }),
          breadcrumbLd([{ name: t('nav.home'), path: localizePath('/', lang) }, { name: t('menu.genres'), path: localizePath('/genres', lang) }]),
        )}
      />
      <header className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/" />
          <Music className="w-5 h-5 text-primary" aria-hidden="true" />
          <h1 className="text-lg font-bold text-foreground">{t('menu.genres')}</h1>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-3 md:px-4 py-4">
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t('genre.browseIntro')}</p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
          {GENRES.map((g) => (
            <li key={g.slug}>
              <Link
                to={`/genres/${g.slug}`}
                className="glass hover:bg-muted/50 rounded-xl p-3 md:p-4 flex items-center gap-3 transition-all hover:scale-[1.02]"
              >
                <Radio className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
                <span className="font-medium text-sm text-foreground truncate">{genreName(g, lang)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

const GenreDetailPage = ({ genre }: { genre: Genre }) => {
  const { t } = useTranslation();
  const lang = useUrlLang();
  const copy = seoCopy(lang);
  const name = genreName(genre, lang);
  const { stations, addStations, currentStation, isPlaying, play } = useGlobalPlayer();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    fetchTagStations(genre.tags)
      .then((list) => active && addStations(list))
      .catch(() => {})
      .finally(() => active && setIsLoading(false));
    return () => { active = false; };
  }, [genre, addStations]);

  const genreStations = useMemo(
    () =>
      stations
        .filter((s) => stationMatchesGenre(s.tags, genre))
        .sort((a, b) => (b.clickcount ?? 0) - (a.clickcount ?? 0))
        .slice(0, 300),
    [stations, genre],
  );

  const path = `/genres/${genre.slug}`;
  const title = fill(copy.genreTitle, { genre: name });
  const description = lang === 'en'
    ? `${genre.intro.split('. ')[0]}. Stream the most popular ${genre.name.toLowerCase()} radio stations from around the world, free.`
    : fill(copy.genreDescription, { genre: name });
  const intro = lang === 'en' ? genre.intro : fill(copy.genreIntro, { genre: name });
  const headline = fill(copy.genreHeadline, { genre: name });
  const others = GENRES.filter((g) => g.slug !== genre.slug).slice(0, 12);
  const guide = GENRE_GUIDES[genre.slug];
  const guideCountries = (guide?.countries ?? []).filter((c) => isKnownCountry(c));

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={title}
        description={description}
        canonicalPath={path}
        englishOnlyContent
        jsonLd={graph(
          webPageLd('CollectionPage', { name: headline, description, path: localizePath(path, lang) }, {
            ...(genreStations.length ? {
              mainEntity: {
                '@type': 'ItemList',
                numberOfItems: Math.min(genreStations.length, 20),
                itemListElement: genreStations.slice(0, 20).map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name })),
              },
            } : {}),
          }),
          breadcrumbLd([{ name: t('nav.home'), path: localizePath('/', lang) }, { name: t('menu.genres'), path: localizePath('/genres', lang) }, { name, path: localizePath(path, lang) }]),
        )}
      />
      <header className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to="/genres" />
          <Music className="w-5 h-5 text-primary" aria-hidden="true" />
          <h1 className="text-lg font-bold text-foreground">{headline}</h1>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-3 md:px-4 py-4">
        <section className="mb-5 glass rounded-xl p-3.5 md:p-5 border border-border/20">
          <p className="text-sm text-muted-foreground leading-relaxed">{intro}</p>
        </section>

        <h2 className="text-sm font-semibold text-foreground mb-2">{t('genre.topStations', { genre: name })}</h2>
        {isLoading && genreStations.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" aria-label={t('station.loading')} />
          </div>
        ) : genreStations.length === 0 ? (
          <p className="text-center py-16 text-muted-foreground">{t('country.noStations')}</p>
        ) : (
          <ul className="space-y-1">
            {genreStations.map((s) => (
              <StationRow key={s.id} station={s} isActive={currentStation?.id === s.id} isPlaying={isPlaying} onPlay={play} />
            ))}
          </ul>
        )}

        {lang === 'en' && guide && (
          <section aria-labelledby="genre-guide" className="mt-8 glass rounded-xl p-4 md:p-6 border border-border/20 space-y-4">
            <h2 id="genre-guide" className="text-lg font-semibold text-foreground">{`About ${genre.name.toLowerCase()} radio`}</h2>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-1">Where it comes from</h3>
              <p className="text-sm text-muted-foreground leading-relaxed"><RichText text={guide.origins} /></p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-1">What to expect on the radio</h3>
              <p className="text-sm text-muted-foreground leading-relaxed"><RichText text={guide.listening} /></p>
            </div>
            {guideCountries.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Good places to start</h3>
                <ul className="flex flex-wrap gap-2">
                  {guideCountries.map((code) => (
                    <li key={code}>
                      <Link to={`/countries/${code}`} className="text-sm px-3 py-1 rounded-full bg-muted/50 hover:bg-muted text-foreground">
                        {getCountryName(code, 'en')}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <nav aria-labelledby="other-genres" className="mt-8">
          <h2 id="other-genres" className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t('menu.genres')}</h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((g) => (
              <li key={g.slug}>
                <Link to={`/genres/${g.slug}`} className="text-sm px-3 py-1 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground">
                  {genreName(g, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

const GenrePage = () => {
  const { genreSlug } = useParams<{ genreSlug: string }>();
  if (!genreSlug) return <GenreListPage />;
  const genre = getGenre(genreSlug);
  return genre ? <GenreDetailPage genre={genre} /> : <NotFound />;
};

export default GenrePage;
