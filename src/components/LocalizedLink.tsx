import { forwardRef } from 'react';
import { Link, useLocation, type LinkProps } from 'react-router-dom';
import { localizePath, splitLang, type Lang } from '@/i18n/locales';

/** Language of the current URL ("/fr/..." -> "fr", otherwise "en"). */
export const useUrlLang = (): Lang => splitLang(useLocation().pathname).lang;

/** Current path without its language prefix. */
export const useBasePath = (): string => splitLang(useLocation().pathname).path;

/** A router link that keeps the visitor in the language of the current URL. */
export const LocalizedLink = forwardRef<HTMLAnchorElement, LinkProps>(({ to, ...props }, ref) => {
  const lang = useUrlLang();
  const target = typeof to === 'string' ? localizePath(to, lang) : to;
  return <Link ref={ref} to={target} {...props} />;
});

LocalizedLink.displayName = 'LocalizedLink';
