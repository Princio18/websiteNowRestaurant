import { useI18n } from '../i18n/I18nContext';

/** Small centred logo shown while a lazily loaded page chunk is fetched. */
export function PageFallback() {
  const { t } = useI18n();
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="route-loading-logo">{t('nav.logo')}</span>
    </div>
  );
}

export default PageFallback;
