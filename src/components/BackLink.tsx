import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

/** Icon-only back button rendered as a real, crawlable link. */
export const BackLink = ({ to }: { to: string }) => {
  const { t } = useTranslation();
  return (
    <Button variant="ghost" size="icon" asChild>
      <Link to={to} aria-label={t('nav.back')}>
        <ArrowLeft className="w-5 h-5 rtl:rotate-180" aria-hidden="true" />
      </Link>
    </Button>
  );
};
