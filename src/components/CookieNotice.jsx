import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';

const KEY = 'consent';

/** Non-blocking consent choice. No tracker is loaded; this only flags future analytics. */
export function CookieNotice() {
  const { t } = useI18n();
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  });

  const choose = (value) => {
    try { localStorage.setItem(KEY, value); } catch { /* ignore */ }
    setChoice(value);
  };

  if (choice) return null;

  return (
    <aside className="cookie-card" aria-label={t('cookie.title')}>
      <p className="cookie-title">{t('cookie.title')}</p>
      <p className="cookie-text">{t('cookie.text')}</p>
      <div className="cookie-actions">
        <button type="button" className="btn-order" onClick={() => choose('accepted')}>{t('cookie.accept')}</button>
        <button type="button" className="btn-ghost" onClick={() => choose('declined')}>{t('cookie.decline')}</button>
      </div>
    </aside>
  );
}

export default CookieNotice;
