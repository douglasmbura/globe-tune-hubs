// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { render } from '@/entry-server';
import { BLOG_POSTS, getBlogPost } from '@/data/blogPosts';
import { isKnownCountry } from '@/data/countries';
import { getGenre } from '@/data/genres';
import { isLocalizable, localizePath } from '@/i18n/locales';

const internalLinks = (text: string) => [...text.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);

describe('blog posts', () => {
  it('have unique slugs, sensible meta descriptions and valid related posts', () => {
    expect(new Set(BLOG_POSTS.map((p) => p.slug)).size).toBe(BLOG_POSTS.length);
    for (const post of BLOG_POSTS) {
      expect(post.description.length, post.slug).toBeGreaterThan(80);
      expect(post.description.length, post.slug).toBeLessThanOrEqual(170);
      for (const r of post.related) expect(getBlogPost(r), `${post.slug} -> ${r}`).toBeDefined();
    }
  });

  it('only link to pages that exist', () => {
    for (const post of BLOG_POSTS) {
      const text = post.body.flatMap((b) => ('items' in b ? b.items : [b.text])).join('\n');
      const links = internalLinks(text);
      expect(links.length, post.slug).toBeGreaterThan(3);
      for (const link of links) {
        const [, first, second, ...rest] = link.split('/');
        const ok =
          link === '/' ||
          (first === 'countries' && (!second || isKnownCountry(second))) ||
          (first === 'genres' && (!second || !!getGenre(second))) ||
          (first === 'blog' && (!second || !!getBlogPost(second)));
        expect(ok && rest.length === 0, `${post.slug}: ${link}`).toBe(true);
      }
    }
  });

  it('are English-only URLs', () => {
    expect(isLocalizable('/blog')).toBe(false);
    expect(isLocalizable('/blog/fun-facts-about-radio')).toBe(false);
    expect(localizePath('/blog', 'fr')).toBe('/blog');
  });
});

describe('blog prerendering', () => {
  it('renders the blog index with every post and Blog structured data', async () => {
    const { html, head } = await render('/blog');
    expect(head?.canonicalUrl).toBe('https://cartofm.com/blog');
    expect(head?.alternates).toEqual([]);
    for (const p of BLOG_POSTS) expect(html).toContain(`href="/blog/${p.slug}"`);
    const types = JSON.parse(head!.jsonLd)['@graph'].map((n: { '@type': string }) => n['@type']);
    expect(types).toEqual(expect.arrayContaining(['Blog', 'CollectionPage', 'BreadcrumbList']));
  });

  it('renders a post as an article with internal links and BlogPosting data', async () => {
    const { html, head } = await render('/blog/how-to-find-radio-stations-worldwide');
    expect(head?.ogType).toBe('article');
    expect(head?.robots).toMatch(/^index/);
    expect(html).toMatch(/<h1[^>]*>How to Find Live Radio Stations/);
    expect(html).toContain('href="/countries/KE"');
    expect(html).toContain('href="/genres/jazz"');
    const posting = JSON.parse(head!.jsonLd)['@graph'].find((n: { '@type': string }) => n['@type'] === 'BlogPosting');
    expect(posting).toMatchObject({ datePublished: '2026-12-11', url: 'https://cartofm.com/blog/how-to-find-radio-stations-worldwide' });
  });

  it('renders unknown posts as noindex', async () => {
    const { head } = await render('/blog/no-such-post');
    expect(head?.robots).toBe('noindex, follow');
  });
});
