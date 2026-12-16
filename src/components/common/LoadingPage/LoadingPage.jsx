import { useTranslation } from 'react-i18next';

export function LoadingPage() {
  const { t } = useTranslation();
  return <div className="page"><p>{t('common.loading')}</p></div>;
}
