/** Single source of truth for the public site URL and brand metadata. */
export const SITE_URL = 'https://cartofm.com';
/** Tip page shared by CartoFM and CartoTV. */
export const KOFI_URL = 'https://ko-fi.com/cartotv';
/** Passport and visa photo maker promoted over the globe. */
export const PASIPOT_URL = 'https://pasipot.com/';
/** Sister site for live TV. Every language, English included, has a prefix there. */
export const cartoTvHomeUrl = (lang: string): string => `https://cartotv.com/${lang}`;
export const SITE_NAME = 'CartoFM';
export const DEFAULT_TITLE = 'CartoFM – Listen to Live Radio Stations Worldwide, Free';
export const DEFAULT_DESCRIPTION =
  'Listen to thousands of live radio stations from every country for free. Spin the 3D globe to discover music, news, sports and talk radio from around the world.';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const TWITTER_HANDLE = '@CartoFM';
/** Public contact address shown on the contact, about and privacy pages. */
export const CONTACT_EMAIL = 'hello@cartofm.com';

/** Absolute URL for a site path. Strips trailing slashes except for the root. */
export const absoluteUrl = (path: string): string => {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
};

/** Map an i18n language code to an Open Graph locale. */
export const OG_LOCALES: Record<string, string> = {
  en: 'en_US', fr: 'fr_FR', es: 'es_ES', de: 'de_DE', sw: 'sw_KE', zh: 'zh_CN',
  ru: 'ru_RU', hi: 'hi_IN', ar: 'ar_AR', pt: 'pt_BR', id: 'id_ID',
};

export const RTL_LANGUAGES = new Set(['ar']);
