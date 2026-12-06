import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '@/i18n';
import { SEOHead } from '@/components/SEOHead';
import { COUNTRY_CODES, getCountryName, isKnownCountry } from '@/data/countries';
import { absoluteUrl } from '@/config/site';
import { breadcrumbLd } from '@/lib/structuredData';

const renderAt = (path: string, ui: React.ReactNode) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="*" element={ui} />
      </Routes>
    </MemoryRouter>,
  );

describe('countries', () => {
  it('has unique ISO codes and resolves names without station data', () => {
    expect(new Set(COUNTRY_CODES).size).toBe(COUNTRY_CODES.length);
    expect(getCountryName('KE')).toBe('Kenya');
    expect(getCountryName('de', 'fr')).toBe('Allemagne');
    expect(isKnownCountry('ke')).toBe(true);
    expect(isKnownCountry('ZZ')).toBe(false);
  });
});

describe('site helpers', () => {
  it('builds canonical URLs on cartofm.com without trailing slashes', () => {
    expect(absoluteUrl('/')).toBe('https://cartofm.com/');
    expect(absoluteUrl('/countries/')).toBe('https://cartofm.com/countries');
  });

  it('numbers breadcrumb items from 1 with absolute URLs', () => {
    const ld = breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Countries', path: '/countries' }]);
    expect(ld.itemListElement[1]).toMatchObject({ position: 2, item: 'https://cartofm.com/countries' });
  });
});

describe('SEOHead', () => {
  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('sets title, description, canonical and JSON-LD, and emits no hreflang', async () => {
    renderAt('/countries/KE/', <SEOHead title="Kenya radio" description="Listen live" jsonLd={{ '@type': 'WebPage' }} />);
    await waitFor(() => expect(document.title).toBe('Kenya radio'));
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe('Listen live');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://cartofm.com/countries/KE');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toMatch(/^index/);
    expect(document.getElementById('page-jsonld')?.textContent).toContain('WebPage');
    expect(document.querySelectorAll('link[hreflang]').length).toBe(0);
  });

  it('marks pages noindex when asked', async () => {
    renderAt('/missing', <SEOHead title="Not found" description="x" noindex />);
    await waitFor(() =>
      expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow'),
    );
  });
});

describe('country list page', () => {
  it('links every country before station data loads', async () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
    const { RadioPlayerProvider } = await import('@/contexts/RadioPlayerContext');
    const { default: CountryPage } = await import('@/pages/CountryPage');
    render(
      <MemoryRouter initialEntries={['/countries']}>
        <RadioPlayerProvider>
          <Routes>
            <Route path="/countries" element={<CountryPage />} />
          </Routes>
        </RadioPlayerProvider>
      </MemoryRouter>,
    );
    const links = await screen.findAllByRole('link', { name: /Kenya/ });
    expect(links[0]).toHaveAttribute('href', '/countries/KE');
    const countryLinks = screen.getAllByRole('link').filter((a) => /^\/countries\/[A-Z]{2}$/.test(a.getAttribute('href') ?? ''));
    expect(new Set(countryLinks.map((a) => a.getAttribute('href'))).size).toBe(COUNTRY_CODES.length);
    vi.unstubAllGlobals();
  });
});

describe('station URLs', () => {
  it('slugifies names and round-trips the UUID', async () => {
    const { stationPath, parseStationId, slugify } = await import('@/lib/stationUrl');
    const id = '96062A7B-0601-11E8-AE97-52543BE04C81';
    expect(slugify('Rádio Nacional — FM 92,5!')).toBe('radio-nacional-fm-92-5');
    const p = stationPath({ id, name: 'Rádio Nacional' })!;
    expect(p).toBe('/stations/radio-nacional-96062a7b-0601-11e8-ae97-52543be04c81');
    expect(parseStationId(p.split('/').pop())).toBe(id.toLowerCase());
    expect(stationPath({ id: 'm3u-123', name: 'X' })).toBeNull();
  });
});
