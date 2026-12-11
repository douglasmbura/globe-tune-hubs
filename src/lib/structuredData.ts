import { SITE_NAME, SITE_URL, absoluteUrl } from '@/config/site';

const WEBSITE_ID = `${SITE_URL}/#website`;
const ORG_ID = `${SITE_URL}/#organization`;

export const organizationLd = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
});

export const websiteLd = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { '@id': ORG_ID },
});

export const webApplicationLd = (description: string) => ({
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': ORG_ID },
});

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

export const webPageLd = (
  type: 'WebPage' | 'CollectionPage' | 'AboutPage',
  { name, description, path }: { name: string; description: string; path: string },
  extra: Record<string, unknown> = {},
) => ({
  '@type': type,
  '@id': `${absoluteUrl(path)}#webpage`,
  name,
  description,
  url: absoluteUrl(path),
  isPartOf: { '@id': WEBSITE_ID },
  ...extra,
});

/** Wrap several nodes in one JSON-LD graph. */
export const graph = (...nodes: Record<string, unknown>[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});

/** A blog article, published by the site's organization. */
export const blogPostingLd = ({
  headline, description, path, datePublished, dateModified, keywords, section, wordCount, image,
}: {
  headline: string; description: string; path: string; datePublished: string; dateModified?: string;
  keywords: string[]; section: string; wordCount: number; image: string;
}) => ({
  '@type': 'BlogPosting',
  '@id': `${absoluteUrl(path)}#article`,
  headline,
  description,
  url: absoluteUrl(path),
  mainEntityOfPage: { '@id': `${absoluteUrl(path)}#webpage` },
  datePublished,
  dateModified: dateModified ?? datePublished,
  inLanguage: 'en',
  keywords: keywords.join(', '),
  articleSection: section,
  wordCount,
  image,
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
  isPartOf: { '@id': `${SITE_URL}/blog#blog` },
});

/** The blog itself, listing its posts. */
export const blogLd = ({ name, description, posts }: { name: string; description: string; posts: { headline: string; path: string; datePublished: string }[] }) => ({
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  name,
  description,
  url: absoluteUrl('/blog'),
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
  blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.headline, url: absoluteUrl(p.path), datePublished: p.datePublished })),
});
