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
    expect(head?.alternates).toHaveLength(0);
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
    // Reviewers and crawlers must reach the policy and content pages from the home page.
    for (const href of ['/guide', '/blog', '/who-we-are', '/privacy', '/terms', '/contact']) expect(html).toContain(`href="${href}"`);
  });

  it('links the home page to CartoTV in the same language', async () => {
    expect((await render('/')).html).toContain('href="https://cartotv.com/en"');
    expect((await render('/fr')).html).toContain('href="https://cartotv.com/fr"');
  });

  it('renders the guide page with the written introduction and a way back to the globe', async () => {
    const { html, head } = await render('/guide');
    expect(head?.robots).toMatch(/^index/);
    expect(head?.canonicalUrl).toBe('https://cartofm.com/guide');
    expect(html).toContain('How it works');
    expect(html).toContain('href="/"');
  });

  it('renders a written guide for a country without a long entry', async () => {
    const { html, head } = await render('/countries/NP', []);
    expect(head?.description).toMatch(/Nepal/);
    expect(html).toContain('Radio Sagarmatha');
  });

  it('renders the FAQ and contact pages as English-only, indexable pages', async () => {
    const faq = await render('/faq');
    expect(faq.head?.robots).toMatch(/^index/);
    expect(faq.head?.alternates).toHaveLength(0);
    expect(JSON.parse(faq.head!.jsonLd)['@graph'].some((n: { '@type': string }) => n['@type'] === 'FAQPage')).toBe(true);
    const contact = await render('/contact');
    expect(contact.html).toContain('mailto:');
  });
});

describe('concurrent prerendering', () => {
  it('keeps each page in its own language when renders overlap', async () => {
    const [en, fr, de] = await Promise.all([render('/'), render('/fr/'), render('/de/countries/KE')]);
    expect(en.html).toContain('Preparing the globe');
    expect(fr.html).toContain('Préparation du globe');
    expect(de.html).toContain('Beliebte Länder');
    expect(en.html).not.toContain('Préparation du globe');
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
    expect(head?.robots).toBe('noindex, follow');
    const ld = JSON.parse(head!.jsonLd)['@graph'];
    expect(ld.find((n: { '@type': string }) => n['@type'] === 'RadioStation')).toMatchObject({ name: 'Capital FM Nairobi' });
  });

  it('renders a genre page with its intro and seeded stations', async () => {
    const { html, head } = await render('/genres/pop', [kenyan]);
    expect(head?.title).toMatch(/^Pop Radio/);
    expect(html).toContain('Capital FM Nairobi');
    expect(html).toContain(`href="/stations/capital-fm-nairobi-${kenyan.id}"`);
    expect(html).toContain('About pop radio');
    expect(head?.robots).toMatch(/^index/);
  });

  it('404s unknown genres', async () => {
    const { head } = await render('/genres/not-a-genre');
    expect(head?.robots).toBe('noindex, follow');
  });
});

describe('localized pages', () => {
  it('renders French country pages in French, kept out of the index (their copy is a template)', async () => {
    const { html, head } = await render('/fr/countries/DE', []);
    expect(head?.lang).toBe('fr');
    expect(head?.title).toBe('Radios Allemagne – Écouter en direct | CartoFM');
    expect(head?.canonicalUrl).toBe('https://cartofm.com/fr/countries/DE');
    expect(head?.robots).toBe('noindex, follow');
    expect(head?.alternates).toHaveLength(0);
    expect(html).toContain('Stations de radio : Allemagne');
    expect(html).toContain('href="/fr/countries"');
  });

  it('keeps station links unprefixed and renders Arabic genre pages', async () => {
    const { html, head } = await render('/ar/genres/news', [{ ...station, id: '96062a7b-0601-11e8-ae97-52543be04c81', tags: ['news'] }]);
    expect(head?.lang).toBe('ar');
    expect(head?.title).toContain('أخبار');
    expect(html).toContain('href="/stations/capital-fm-nairobi-96062a7b-0601-11e8-ae97-52543be04c81"');
  });

  it('switches back to English for unprefixed URLs', async () => {
    await render('/fr/countries');
    const { head } = await render('/countries');
    expect(head?.lang).toBe('en');
    expect(head?.title).toMatch(/^Listen to Radio by Country/);
  });
});
