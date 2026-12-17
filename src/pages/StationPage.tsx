import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { ExternalLink, Loader2, Pause, Play, Radio } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BackLink } from '@/components/BackLink';
import { GlobalPlayerBar } from '@/components/GlobalPlayerBar';
import { SEOHead } from '@/components/SEOHead';
import { SiteFooter } from '@/components/SiteFooter';
import { Button } from '@/components/ui/button';
import { useGlobalPlayer } from '@/contexts/RadioPlayerContext';
import { getCountryName, isKnownCountry } from '@/data/countries';
import { genresForTags } from '@/data/genres';
import type { RadioStation } from '@/data/radioStations';
import { fetchStationById } from '@/services/radioBrowserApi';
import { canonicalStationId } from '@/services/stationCatalog';
import { parseStationId, stationPath } from '@/lib/stationUrl';
import { absoluteUrl } from '@/config/site';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';

const safeHttpUrl = (url: string | undefined) => (url && /^https?:\/\//i.test(url) ? url : undefined);

const describe = (s: RadioStation, countryName: string) => {
  const place = s.city && s.city !== s.country ? `${s.city}, ${countryName}` : countryName;
  const genre = s.genre && s.genre !== 'Radio' ? ` playing ${s.genre}` : '';
  return `${s.name} is a radio station from ${place}${genre}. Listen live and free on CartoFM, with no sign-up.`;
};

const StationContent = ({ station }: { station: RadioStation }) => {
  const { t, i18n } = useTranslation();
  const { stations, currentStation, isPlaying, play, pause, requestCountryStations } = useGlobalPlayer();
  const code = station.countryCode?.toUpperCase() ?? '';
  const hasCountryPage = isKnownCountry(code);
  const countryName = code ? getCountryName(code, 'en') : station.country;
  const localCountryName = code ? getCountryName(code, i18n.resolvedLanguage || 'en') : station.country;
  const path = stationPath(station) ?? '/';
  const genres = genresForTags(station.tags);
  const homepage = safeHttpUrl(station.homepage);
  const isCurrent = currentStation?.id === station.id;

  useEffect(() => {
    if (hasCountryPage) requestCountryStations(code);
  }, [code, hasCountryPage, requestCountryStations]);

  const related = useMemo(
    () =>
      stations
        .filter((s) => s.countryCode?.toUpperCase() === code && s.id !== station.id && stationPath(s))
        .sort((a, b) => (b.clickcount ?? 0) - (a.clickcount ?? 0))
        .slice(0, 12),
    [stations, code, station.id],
  );

  const title = `${station.name} – Listen Live Online | ${countryName} Radio | CartoFM`;
  const description = `Listen to ${station.name} live${station.city && station.city !== station.country ? ` from ${station.city}` : ''}, ${countryName}. ${
    station.genre && station.genre !== 'Radio' ? `${station.genre[0].toUpperCase()}${station.genre.slice(1)} radio` : 'Live radio'
  } streaming free on CartoFM.`;

  const crumbs = [
    { name: 'Home', path: '/' },
    ...(hasCountryPage ? [{ name: 'Countries', path: '/countries' }, { name: countryName, path: `/countries/${code}` }] : []),
    { name: station.name, path },
  ];

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        canonicalPath={path}
        // Station pages are mostly directory data (name, stream, tags), so they stay out of
        // search results; country, genre and blog pages carry the site's written content.
        noindex
        ogType="music.radio_station"
        jsonLd={graph(
          webPageLd('WebPage', { name: title, description, path }, { mainEntity: { '@id': `${absoluteUrl(path)}#station` } }),
          {
            '@type': 'RadioStation',
            '@id': `${absoluteUrl(path)}#station`,
            name: station.name,
            url: absoluteUrl(path),
            ...(station.favicon?.startsWith('https://') ? { logo: station.favicon, image: station.favicon } : {}),
            ...(homepage ? { sameAs: [homepage] } : {}),
            ...(countryName ? { areaServed: { '@type': 'Country', name: countryName } } : {}),
            ...(code ? { address: { '@type': 'PostalAddress', addressCountry: code, ...(station.city && station.city !== station.country ? { addressRegion: station.city } : {}) } } : {}),
            ...(station.genre ? { genre: station.genre } : {}),
          },
          breadcrumbLd(crumbs),
        )}
      />

      <header className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <BackLink to={hasCountryPage ? `/countries/${code}` : '/'} />
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground truncate">
            <ol className="flex items-center gap-1.5">
              {crumbs.slice(0, -1).map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <Link to={c.path} className="hover:text-foreground">{c.name}</Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-3 md:px-4 py-6 space-y-6">
        <section className="glass rounded-xl p-4 md:p-6 border border-border/20 flex flex-col sm:flex-row gap-5 items-start">
          <div className="w-20 h-20 rounded-xl bg-muted/50 flex items-center justify-center flex-shrink-0 overflow-hidden">
            {station.favicon ? (
              <img src={station.favicon} alt={`${station.name} logo`} width={80} height={80} className="w-20 h-20 object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            ) : (
              <Radio className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-foreground break-words">{station.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {[station.city !== station.country ? station.city : '', localCountryName].filter(Boolean).join(', ')}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">{describe(station, countryName)}</p>
            <Button className="mt-4" onClick={() => (isCurrent && isPlaying ? pause() : play(station))}>
              {isCurrent && isPlaying ? <Pause className="w-4 h-4 mr-2" aria-hidden="true" /> : <Play className="w-4 h-4 mr-2" aria-hidden="true" />}
              {t('station.listenLive')}
            </Button>
          </div>
        </section>

        <section aria-labelledby="station-details" className="glass rounded-xl p-4 md:p-6 border border-border/20">
          <h2 id="station-details" className="text-sm font-semibold text-foreground mb-3">{t('station.details')}</h2>
          <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
            <dt className="text-muted-foreground">{t('station.country')}</dt>
            <dd>{hasCountryPage ? <Link to={`/countries/${code}`} className="text-primary hover:underline">{localCountryName}</Link> : localCountryName}</dd>
            {station.language && (
              <>
                <dt className="text-muted-foreground">{t('station.language')}</dt>
                <dd className="capitalize">{station.language}</dd>
              </>
            )}
            {(genres.length > 0 || (station.tags?.length ?? 0) > 0) && (
              <>
                <dt className="text-muted-foreground">{t('station.genres')}</dt>
                <dd className="flex flex-wrap gap-x-3 gap-y-1">
                  {genres.length > 0
                    ? genres.map((g) => <Link key={g.slug} to={`/genres/${g.slug}`} className="text-primary hover:underline">{g.name}</Link>)
                    : station.tags!.slice(0, 5).map((tag) => <span key={tag} className="capitalize">{tag}</span>)}
                </dd>
              </>
            )}
            {(station.bitrate || station.codec) && (
              <>
                <dt className="text-muted-foreground">{t('station.quality')}</dt>
                <dd>{[station.bitrate ? `${station.bitrate} kbps` : '', station.codec].filter(Boolean).join(' · ')}</dd>
              </>
            )}
            {homepage && (
              <>
                <dt className="text-muted-foreground">{t('station.website')}</dt>
                <dd>
                  <a href={homepage} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline inline-flex items-center gap-1 break-all">
                    {homepage.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    <ExternalLink className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </>
            )}
          </dl>
        </section>

        {related.length > 0 && (
          <nav aria-labelledby="related-stations">
            <h2 id="related-stations" className="text-sm font-semibold text-foreground mb-3">
              {t('station.moreFrom', { country: localCountryName })}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {related.map((s) => (
                <li key={s.id}>
                  <Link to={stationPath(s)!} className="glass rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-muted/50 text-sm text-foreground">
                    <Radio className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" aria-hidden="true" />
                    <span className="truncate">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </main>
    </>
  );
};

const StationPage = () => {
  const { t } = useTranslation();
  const { stationSlug } = useParams<{ stationSlug: string }>();
  const id = parseStationId(stationSlug);
  const navigate = useNavigate();
  const { stations, addStations } = useGlobalPlayer();
  // A duplicate's id resolves to the copy that was kept, so old links still find the station.
  const known = useMemo(() => {
    if (!id) return undefined;
    const target = canonicalStationId(id);
    return stations.find((s) => s.id.toLowerCase() === target) ?? stations.find((s) => s.id.toLowerCase() === id);
  }, [stations, id]);

  // Send outdated links (renamed station, merged duplicate) to the station's current URL.
  useEffect(() => {
    if (!known) return;
    const current = stationPath(known);
    if (current && stationSlug && `/stations/${stationSlug}` !== current && decodeURIComponent(`/stations/${stationSlug}`) !== current) {
      navigate(current, { replace: true });
    }
  }, [known, stationSlug, navigate]);
  const [status, setStatus] = useState<'loading' | 'missing' | 'ready'>(known ? 'ready' : 'loading');

  useEffect(() => {
    if (known) { setStatus('ready'); return; }
    if (!id) { setStatus('missing'); return; }
    let active = true;
    setStatus('loading');
    fetchStationById(id)
      .then((s) => {
        if (!active) return;
        if (s) addStations([s]);
        else setStatus('missing');
      })
      .catch(() => active && setStatus('missing'));
    return () => { active = false; };
  }, [id, known, addStations]);

  return (
    <div className="min-h-screen bg-background pb-24">
      {known ? (
        <StationContent station={known} />
      ) : (
        <>
          <SEOHead title="Radio station – CartoFM" description="Listen to live radio stations from every country on CartoFM." noindex />
          <main className="max-w-3xl mx-auto px-4 py-24 text-center text-muted-foreground">
            {status === 'missing' ? (
              <>
                <h1 className="text-lg mb-4">{t('station.unavailable')}</h1>
                <Link to="/countries" className="text-primary underline">{t('menu.countries')}</Link>
              </>
            ) : (
              <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" aria-label={t('station.loading')} />
            )}
          </main>
        </>
      )}
      <SiteFooter />
      <GlobalPlayerBar />
    </div>
  );
};

export default StationPage;
