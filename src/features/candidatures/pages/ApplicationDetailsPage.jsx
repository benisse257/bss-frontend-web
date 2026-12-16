import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { useTranslation } from 'react-i18next';
export default function Page() { const { t } = useTranslation(); return <PagePlaceholder title={t('applications.details.title')} subtitle={t('applications.details.subtitle')} breadcrumbs={[t('applications.eyebrow'), t('applications.details.breadcrumb')]}/>; }
