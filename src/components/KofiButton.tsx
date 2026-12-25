import { Coffee } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { KOFI_URL } from '@/config/site';

/** Round Ko-fi button on the globe page, placed by Index.tsx. */
export const KofiButton = () => {
  const { t } = useTranslation();
  const label = t('support.kofi');

  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-kofi text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kofi/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Coffee className="h-5 w-5" aria-hidden="true" />
    </a>
  );
};
