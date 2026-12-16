import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { useTranslation } from 'react-i18next';
export default function Page() { const { t } = useTranslation(); return <PagePlaceholder title={t('applications.tracking.title')} subtitle={t('applications.tracking.subtitle')} breadcrumbs={[t('applications.eyebrow'), t('applications.tracking.breadcrumb')]}/>; }
