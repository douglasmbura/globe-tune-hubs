/**
 * Build-time renderer. scripts/prerender.mjs calls render() once per public route
 * and writes the HTML into dist/<route>/index.html, so crawlers and link previews
 * get real content and route-specific head tags without running JavaScript.
 */
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { QueryClient } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { isLocalizable, splitLang } from '@/i18n/locales';
import { AppProviders } from './AppProviders';
import { AppRoutes } from './AppRoutes';
import { HeadContext, type HeadCollector, type HeadData } from '@/lib/headContext';
import type { RadioStation } from '@/data/radioStations';

export interface RenderResult {
  html: string;
  head?: HeadData;
}

export const render = async (url: string, seedStations: RadioStation[] = []): Promise<RenderResult> => {
  // The URL decides the language (/fr/... is French); station pages are English.
  // Each render gets its own i18n instance: pages load as lazy chunks, so a render can
  // suspend while the prerenderer starts others, and a shared language would leak between them.
  const lng = isLocalizable(url) ? splitLang(url).lang : 'en';
  const i18nForRender = i18n.cloneInstance({ lng });
  await i18nForRender.changeLanguage(lng);
  const collector: HeadCollector = {};
  const app = (
    <I18nextProvider i18n={i18nForRender}>
      <HeadContext.Provider value={collector}>
        <StaticRouter location={url}>
          <AppProviders queryClient={new QueryClient()} seedStations={seedStations}>
            <AppRoutes />
          </AppProviders>
        </StaticRouter>
      </HeadContext.Provider>
    </I18nextProvider>
  );

  const html = await new Promise<string>((resolve, reject) => {
    let out = '';
    const sink = new PassThrough();
    sink.on('data', (chunk) => (out += chunk));
    sink.on('end', () => resolve(out));
    const stream = renderToPipeableStream(app, {
      onAllReady: () => stream.pipe(sink),
      onShellError: reject,
      onError: reject,
    });
  });

  return { html, head: collector.data };
};

// Data the prerender script needs to enumerate routes.
export { COUNTRY_CODES } from '@/data/countries';
export { GENRES } from '@/data/genres';
export { BLOG_POSTS } from '@/data/blogPosts';
export { stationPath } from '@/lib/stationUrl';
export { LANGS, HREFLANG, localizePath } from '@/i18n/locales';
export { dedupeStations, canonicalStationId } from '@/services/stationCatalog';
