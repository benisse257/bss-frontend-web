import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();
  return <footer className="footer"><div className="container">© {new Date().getFullYear()} {t('app.name')}</div></footer>;
}
