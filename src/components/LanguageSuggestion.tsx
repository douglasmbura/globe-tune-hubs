import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useBasePath } from '@/components/LocalizedLink';
import { DEFAULT_LANG, LANG_STORAGE_KEY, isLang, localizePath, type Lang } from '@/i18n/locales';
import { languageNames } from '@/i18n/translations';
import { chooseLanguage } from '@/lib/languageChoice';

const DISMISS_KEY = 'cartofm-language-suggestion-dismissed';

/**
 * On English pages, offer the visitor's browser language when we have it.
 * A suggestion instead of an automatic redirect keeps every URL stable for
 * search engines, which crawl without a language preference.
 */
export const LanguageSuggestion = () => {
  const basePath = useBasePath();
  const [suggested, setSuggested] = useState<Lang | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_STORAGE_KEY) || sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      return;
    }
    const match = (navigator.languages ?? [navigator.language])
      .map((l) => l.toLowerCase().split('-')[0])
      .find((l) => isLang(l));
    if (match && match !== DEFAULT_LANG) setSuggested(match as Lang);
  }, []);

  if (!suggested) return null;

  const dismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* ignore */ }
    setSuggested(null);
  };

  return (
    <div
      lang={suggested}
      className="fixed top-14 md:top-16 left-1/2 -translate-x-1/2 z-50 glass-strong border border-border/50 rounded-full pl-4 pr-1 py-1 flex items-center gap-2 text-sm shadow-lg"
    >
      <Link to={localizePath(basePath, suggested)} hrefLang={suggested} onClick={() => chooseLanguage(suggested)} className="text-primary font-medium">
        {languageNames[suggested]} →
      </Link>
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="p-1.5 rounded-full hover:bg-muted/50">
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
};
