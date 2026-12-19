import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFound() {
  const { t } = useI18n();
  usePageMeta({ title: t('meta.notFound.title'), description: t('meta.notFound.description') });

  return (
    <section className="not-found">
      <h1 className="page-title">404</h1>
      <p className="page-sub">{t('notFound.text')}</p>
      <Link className="btn-ghost" to="/">
        <ArrowLeft size={16} aria-hidden="true" /> {t('notFound.home')}
      </Link>
    </section>
  );
}

export default NotFound;
