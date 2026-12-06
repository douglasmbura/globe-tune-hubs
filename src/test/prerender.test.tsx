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

describe('genre and station pages', () => {
  const kenyan: RadioStation = {
    ...station,
    id: '96062a7b-0601-11e8-ae97-52543be04c81',
    tags: ['pop', 'news'],
    homepage: 'https://www.capitalfm.co.ke',
    bitrate: 128,
    codec: 'MP3',
  };

  it('renders a station page with RadioStation data, genre links and a canonical slug URL', async () => {
    const { html, head } = await render(`/stations/wrong-slug-${kenyan.id}`, [kenyan]);
    expect(head?.canonicalUrl).toBe(`https://cartofm.com/stations/capital-fm-nairobi-${kenyan.id}`);
    expect(html).toMatch(/<h1[^>]*>Capital FM Nairobi<\/h1>/);
    expect(html).toContain('href="/genres/pop"');
    expect(html).toContain('href="/countries/KE"');
    expect(html).toContain('rel="noopener noreferrer nofollow"');
    const ld = JSON.parse(head!.jsonLd)['@graph'];
    expect(ld.find((n: { '@type': string }) => n['@type'] === 'RadioStation')).toMatchObject({ name: 'Capital FM Nairobi' });
  });

  it('renders a genre page with its intro and seeded stations', async () => {
    const { html, head } = await render('/genres/pop', [kenyan]);
    expect(head?.title).toMatch(/^Pop Radio/);
    expect(html).toContain('Capital FM Nairobi');
    expect(html).toContain(`href="/stations/capital-fm-nairobi-${kenyan.id}"`);
  });

  it('404s unknown genres', async () => {
    const { head } = await render('/genres/not-a-genre');
    expect(head?.robots).toBe('noindex, follow');
  });
});
