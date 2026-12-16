import { useTranslation } from 'react-i18next';
import { PagePlaceholder } from '@/components/common/PagePlaceholder';

export default function Page() {
  const { t } = useTranslation();
  return (
    <PagePlaceholder
      title={t('citizen.settings.title')}
      subtitle={t('citizen.settings.subtitle')}
      breadcrumbs={[t('space.citizen'), t('citizen.settings.breadcrumb')]}
    />
  );
}
