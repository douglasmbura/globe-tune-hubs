import { Radio, Tv } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUrlLang } from '@/components/LocalizedLink';
import { cartoTvHomeUrl } from '@/config/site';

const ITEM = 'flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap';

/**
 * Switches between CartoFM (this site) and its sister site CartoTV.
 * Opens in the same tab so radio and TV never play over each other.
 * Phones and tablets have no room in the header, so it hangs just below it there.
 */
export const TvRadioSwitch = () => {
  const { t } = useTranslation();
  const lang = useUrlLang();

  return (
    <nav
      aria-label={t('siteSwitch.label')}
      className="absolute left-1/2 top-full mt-2 flex -translate-x-1/2 items-center gap-1 rounded-xl border border-border/50 bg-card/90 p-1 lg:static lg:mt-0 lg:mr-2 lg:translate-x-0"
    >
      <a
        href={cartoTvHomeUrl(lang)}
        title="CartoTV"
        className={`${ITEM} text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
      >
        <Tv className="h-4 w-4" aria-hidden="true" />
        {t('siteSwitch.tv')}
      </a>
      <span aria-current="true" className={`${ITEM} bg-primary text-primary-foreground`}>
        <Radio className="h-4 w-4" aria-hidden="true" />
        {t('siteSwitch.radio')}
      </span>
    </nav>
  );
};
