import { useTranslation } from 'react-i18next';
import { PASIPOT_URL } from '@/config/site';

/** Round Pasipot button on the globe page, placed by Index.tsx. */
export const PasipotButton = () => {
  const { t } = useTranslation();
  const label = t('support.pasipot');

  return (
    <a
      href={PASIPOT_URL}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <img src="/pasipot-logo.webp" alt="" width={28} height={28} className="h-7 w-7" />
    </a>
  );
};
