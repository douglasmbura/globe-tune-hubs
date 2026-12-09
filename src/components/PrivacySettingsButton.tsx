import { useTranslation } from 'react-i18next';
import { openPrivacySettings } from '@/lib/consent';

/** Reopens Google's consent message so visitors can change or withdraw consent. */
export const PrivacySettingsButton = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  return (
    <button type="button" onClick={openPrivacySettings} className={className}>
      {t('footer.privacySettings')}
    </button>
  );
};
