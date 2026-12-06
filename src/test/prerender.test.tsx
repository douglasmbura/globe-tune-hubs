// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { render } from '@/entry-server';
import type { RadioStation } from '@/data/radioStations';

const station: RadioStation = {
  id: 'abc', name: 'Capital FM Nairobi', country: 'Kenya', countryCode: 'KE', city: 'Nairobi',
  genre: 'pop', streamUrl: 'https://example.com/stream', latitude: -1.28, longitude: 36.82,
};

describe('prerender', () => {
  it('renders country content, head tags and seeded stations to HTML', async () => {
    const { html, head } = await render('/countries/KE', [station]);
    expect(head?.title).toMatch(/Kenya/);
    expect(head?.canonicalUrl).toBe('https://cartofm.com/countries/KE');
    expect(head?.robots).toMatch(/^index/);
    expect(html).toContain('<h1');
    expect(html).toContain('Capital FM Nairobi');
    expect(html).toContain('href="/countries"');
    expect(JSON.parse(head!.jsonLd)['@graph'][1]['@type']).toBe('BreadcrumbList');
  });

  it('renders the 404 page as noindex', async () => {
    const { head } = await render('/countries/ZZ');
    expect(head?.robots).toBe('noindex, follow');
  });

  it('renders the home page with an h1 and a link to countries', async () => {
    const { html, head } = await render('/');
    expect(head?.title).toMatch(/CartoFM/);
    expect(html).toMatch(/<h1[^>]*>CartoFM/);
    expect(html).toContain('href="/countries"');
  });
});
