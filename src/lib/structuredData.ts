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
