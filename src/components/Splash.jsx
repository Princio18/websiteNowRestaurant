import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';

const SESSION_KEY = 'splash';

/** Brand splash, shown once per browser session. */
export function Splash() {
  const { t } = useI18n();
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [mounted, setMounted] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try { return sessionStorage.getItem(SESSION_KEY) !== '1'; } catch { return true; }
  });
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!mounted) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mark = () => { try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* ignore */ } };
    if (reduced) {
      mark();
      setMounted(false);
      return undefined;
    }
    mark(); // one splash attempt per session, even if the user navigates away

    let cancelled = false;
    const started = performance.now();
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 3000));
    Promise.race([fonts, timeout]).then(() => {
      if (cancelled) return;
      const wait = Math.max(0, Math.min(1500, 2500 - (performance.now() - started)));
      window.setTimeout(() => {
        if (cancelled) return;
        mark();
        setDone(true);
        window.setTimeout(() => { if (!cancelled) setMounted(false); }, 500);
      }, wait);
    });
    return () => { cancelled = true; };
  }, [mounted]);

  if (reduced || (!mounted && sessionStorage.getItem(SESSION_KEY) === '1')) return null;
  return (
    <div className={`splash${done ? ' is-done' : ''}`} aria-hidden="true">
      <span className="splash-logo">{t('nav.logo')}</span>
    </div>
  );
}

export default Splash;
