import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { useTranslation } from 'react-i18next';
export default function Page() { const { t } = useTranslation(); return <PagePlaceholder title={t('opportunities.createTitle')} subtitle={t('opportunities.createSubtitle')} breadcrumbs={[t('opportunities.title'), t('opportunities.new')]}/>; }
