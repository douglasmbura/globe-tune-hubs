import { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Radio, Play, Search, MapPin, Music, Globe, Loader2 } from 'lucide-react';
import { BackLink } from '@/components/BackLink';
import { SiteFooter } from '@/components/SiteFooter';
import NotFound from '@/pages/NotFound';
import { COUNTRY_CODES, getCountryName, isKnownCountry } from '@/data/countries';
import { breadcrumbLd, graph, webPageLd } from '@/lib/structuredData';
import { absoluteUrl } from '@/config/site';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PlayerControls } from '@/components/PlayerControls';
import { SEOHead } from '@/components/SEOHead';
import { searchStations } from '@/data/radioStations';
import { fetchCountryCounts } from '@/services/radioBrowserApi';
import { useGlobalPlayer } from '@/contexts/RadioPlayerContext';
import { getCountryContent, getCountryListSEO } from '@/data/countryRadioContent';
import { useTranslation } from 'react-i18next';

const CountryFlag = ({ code, size = 'w-8 h-6' }: { code: string; size?: string }) => (
  <img
    src={`https://flagicons.lipis.dev/flags/4x3/${code.toLowerCase()}.svg`}
    alt=""
    width={40}
    height={30}
    loading="lazy"
    className={`${size} rounded-sm object-cover`}
    onError={(e) => {
      (e.target as HTMLImageElement).style.display = 'none';
    }}
  />
);

const CountryListPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();
  const {
    stations,
    currentStation, isPlaying, isLoading: playerLoading, volume, error,
    play, pause, setVolume, stop,
    bands, activePreset, updateBands, applyPreset,
    isFavorite, toggleFavorite,
  } = useGlobalPlayer();

  const seo = getCountryListSEO();

  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || 'en';

  // One small request for per-country totals instead of downloading every station.
  const [apiCounts, setApiCounts] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    let active = true;
    fetchCountryCounts().then((c) => active && setApiCounts(c)).catch(() => {});
    return () => { active = false; };
  }, []);

  // Every country gets a link immediately (from the static list), so the page is
  // useful and crawlable before station data arrives. Counts fill in as it loads.
  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of stations) {
      if (!s.countryCode) continue;
      const code = s.countryCode.toUpperCase();
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }
    const q = searchQuery.trim().toLowerCase();
    return COUNTRY_CODES
      .map((code) => ({ code, name: getCountryName(code, lang), count: apiCounts?.[code] ?? counts.get(code) ?? 0 }))
      .filter((c) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q)
      .sort((a, b) => a.name.localeCompare(b.name, lang));
  }, [stations, searchQuery, lang, apiCounts]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={seo.title}
        description={seo.description}
        jsonLd={graph(
          webPageLd('CollectionPage', { name: 'Listen to Radio by Country', description: seo.description, path: '/countries' }, {
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: COUNTRY_CODES.length,
              itemListElement: COUNTRY_CODES.map((code, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `${getCountryName(code)} radio stations`,
                url: absoluteUrl(`/countries/${code}`),
              })),
            },
          }),
          breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Countries', path: '/countries' }]),
        )}
      />

      <div className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
<BackLink to="/" />
          <Globe className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-bold">
            <span className="text-gradient-primary">{t('country.listenBy')}</span>{' '}
            <span className="text-gradient-accent">{t('country.country')}</span>
          </h1>
          <span className="text-xs text-muted-foreground ml-auto">
            {t('country.countries', { count: countries.length })}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 md:px-4 py-3 md:py-4">
        <div className="mb-4 md:mb-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t('country.browseIntro')}
          </p>
        </div>

        <div className="relative mb-4 md:mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('country.searchCountries')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted/50 border-border/50"
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
          {countries.map((country) => (
            <li key={country.code}>
              <Link
                to={`/countries/${country.code}`}
                className="glass hover:bg-muted/50 rounded-xl p-3 md:p-4 flex items-center gap-3 text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <CountryFlag code={country.code} size="w-10 h-7" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate text-sm">{country.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {country.count > 0 ? t('country.stations', { count: country.count }) : '\u00a0'}
                  </p>
                </div>
                <Radio className="w-4 h-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <SiteFooter />

      <PlayerControls
        station={currentStation}
        isPlaying={isPlaying}
        isLoading={playerLoading}
        volume={volume}
        error={error}
        onPlay={() => currentStation && play(currentStation)}
        onPause={pause}
        onVolumeChange={setVolume}
        onStop={stop}
        eqBands={bands}
        eqActivePreset={activePreset}
        onEqBandsChange={updateBands}
        onEqPresetChange={applyPreset}
        isFavorite={currentStation ? isFavorite(currentStation.id) : false}
        onToggleFavorite={() => currentStation && toggleFavorite(currentStation.id)}
      />
    </div>
  );
};

const CountryDetailPage = () => {
  const { countryCode } = useParams<{ countryCode: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();
  const {
    stations, requestCountryStations,
    currentStation, isPlaying, isLoading: playerLoading, volume, error,
    play, pause, setVolume, stop,
    bands, activePreset, updateBands, applyPreset,
    isFavorite, toggleFavorite,
  } = useGlobalPlayer();

  const countryStations = useMemo(() => {
    const filtered = stations.filter(
      s => s.countryCode?.toUpperCase() === countryCode?.toUpperCase()
    );
    if (!searchQuery) return filtered;
    return searchStations(filtered, searchQuery);
  }, [stations, countryCode, searchQuery]);

  const code = (countryCode || '').toUpperCase();
  const [isLoadingStations, setIsLoadingStations] = useState(true);
  useEffect(() => {
    let active = true;
    setIsLoadingStations(true);
    requestCountryStations(code).finally(() => active && setIsLoadingStations(false));
    return () => { active = false; };
  }, [code, requestCountryStations]);
  // Content is written in English, so the English name keeps title and body consistent.
  const countryName = getCountryName(code, 'en');
  const content = useMemo(
    () => getCountryContent(code, countryName, countryStations.length),
    [code, countryName, countryStations.length]
  );

  const path = `/countries/${code}`;
  const jsonLd = useMemo(() => graph(
    webPageLd('CollectionPage', { name: content.headline, description: content.metaDescription, path }, {
      about: { '@type': 'Country', name: countryName },
      ...(countryStations.length > 0 ? { numberOfItems: countryStations.length } : {}),
    }),
    breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Countries', path: '/countries' },
      { name: countryName, path },
    ]),
  ), [content, countryName, path, countryStations.length]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <SEOHead
        title={content.metaTitle}
        description={content.metaDescription}
        jsonLd={jsonLd}
        canonicalPath={path}
      />

      <div className="glass border-b border-border/30 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
<BackLink to="/countries" />
          <CountryFlag code={code} size="w-8 h-6" />
          <div>
            <h1 className="text-base font-bold text-foreground">{content.headline}</h1>
            {countryStations.length > 0 && (
              <p className="text-xs text-muted-foreground">{t('country.stations', { count: countryStations.length })}</p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 md:px-4 py-3 md:py-4">
        {/* Not animated: this is the page's main content and LCP element, and must be visible in prerendered HTML. */}
        <section className="mb-4 md:mb-6 glass rounded-xl p-3.5 md:p-5 border border-border/20">
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {content.intro}
          </p>
          <h2 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
            <Radio className="w-4 h-4 text-primary" />
            {t('country.radioLandscape')}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {content.landscape}
          </p>
          {content.funFact && (
            <div className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">{t('country.didYouKnow')}</span>{' '}
                {content.funFact}
              </p>
            </div>
          )}
        </section>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('country.searchStations')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted/50 border-border/50"
          />
        </div>

        {isLoadingStations && countryStations.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : countryStations.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Radio className="w-12 h-12 mx-auto mb-3 opacity-40" />
            <p>{t('country.noStations')}</p>
          </div>
        ) : (
          <ScrollArea className="h-[calc(100dvh-380px)] md:h-[calc(100dvh-420px)]">
            <div className="space-y-1">
              {countryStations.map((station) => {
                const isActive = currentStation?.id === station.id;
                return (
                  <button
                    key={station.id}
                    onClick={() => play(station)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all ${
                      isActive
                        ? 'bg-accent/10 border border-accent/30'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isActive ? 'bg-accent/20' : 'bg-muted/50'
                    }`}>
                      {station.favicon ? (
                        <img
                          src={station.favicon}
                          alt=""
                          className="w-7 h-7 rounded-md object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      ) : (
                        <Radio className={`w-4 h-4 ${isActive ? 'text-accent' : 'text-muted-foreground'}`} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${isActive ? 'text-accent' : 'text-foreground'}`}>
                        {station.name}
                      </p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-0.5 truncate">
                          <MapPin className="w-2.5 h-2.5" />
                          {station.city}
                        </span>
                        <span className="flex items-center gap-0.5 truncate capitalize">
                          <Music className="w-2.5 h-2.5" />
                          {station.genre}
                        </span>
                      </div>
                    </div>

                    {isActive && isPlaying ? (
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        <span className="text-[10px] font-mono text-accent">LIVE</span>
                      </div>
                    ) : (
                      <Play className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </div>

      <SiteFooter />

      <PlayerControls
        station={currentStation}
        isPlaying={isPlaying}
        isLoading={playerLoading}
        volume={volume}
        error={error}
        onPlay={() => currentStation && play(currentStation)}
        onPause={pause}
        onVolumeChange={setVolume}
        onStop={stop}
        eqBands={bands}
        eqActivePreset={activePreset}
        onEqBandsChange={updateBands}
        onEqPresetChange={applyPreset}
        isFavorite={currentStation ? isFavorite(currentStation.id) : false}
        onToggleFavorite={() => currentStation && toggleFavorite(currentStation.id)}
      />
    </div>
  );
};

const CountryPage = () => {
  const { countryCode } = useParams<{ countryCode: string }>();
  if (countryCode) {
    if (!isKnownCountry(countryCode)) return <NotFound />;
    return <CountryDetailPage />;
  }
  return <CountryListPage />;
};

export default CountryPage;
