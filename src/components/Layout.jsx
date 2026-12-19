import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ReserveBar } from './ReserveBar';
import { Splash } from './Splash';
import { JsonLd } from './JsonLd';
import { CookieNotice } from './CookieNotice';
import { PageFallback } from './PageFallback';
import { useTheme } from '../hooks/useTheme';
import { useDetail } from '../context/ToastContext';
import { useI18n } from '../i18n/I18nContext';

/** Fixed background + navbar shared by every route; Home keeps its own turntable. */
export function Layout() {
  const location = useLocation();
  const home = location.pathname === '/';
  const [theme, toggleTheme] = useTheme();
  const [detail] = useDetail();
  const { t } = useI18n();

  useEffect(() => {
    document.body.classList.toggle('no-scroll', home);
    return () => document.body.classList.remove('no-scroll');
  }, [home]);

  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className={`app${home && detail ? ' is-detail' : ''}`}>
      <a className="skip-link" href="#main">{t('a11y.skip')}</a>
      <div className="bg" style={{ backgroundImage: "url('/background.jpg')" }} aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Splash />
      <JsonLd />
      {home ? (
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
      ) : (
        <>
          <main id="main" className="page" tabIndex={-1}>
            <div className="route" key={location.pathname}>
              <Suspense fallback={<PageFallback />}><Outlet /></Suspense>
            </div>
          </main>
          <Footer />
        </>
      )}
      <ReserveBar />
      <CookieNotice />
    </div>
  );
}

export default Layout;
