import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export function Navbar({ theme, onToggleTheme }) {
  const { t, lang, setLang } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [
    ['nav.about', '/about'],
    ['nav.menu', '/menu'],
    ['nav.room', '/room'],
    ['nav.contact', '/contact'],
  ];
  const close = () => setOpen(false);

  // Solid black navbar once the user scrolls a routed page (About, Menu, The Room, Contact, ...).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setScrolled(window.scrollY > 4); }, [location.pathname]);

  return (
    <header className={`nav${scrolled ? ' nav--solid' : ''}`}>
      <Link className="logo" to="/" onClick={close} aria-label={t('nav.logo')}>{t('nav.logo')}</Link>

      <nav className="nav-right" aria-label={t('nav.main')}>
        <ul className="nav-links">
          {links.map(([k, to]) => (
            <li key={k}><NavLink to={to} onClick={close} className={({ isActive }) => (isActive ? 'active' : undefined)}>{t(k)}</NavLink></li>
          ))}
        </ul>
        <div className="nav-tools">
          <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={t('nav.theme')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--text"
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            aria-label={t('nav.lang')}
          >
            {lang.toUpperCase()}
          </button>
        </div>
        <button type="button" className="btn-order" onClick={() => navigate('/contact#reserve')}>{t('nav.order')}</button>
        <button
          type="button"
          className="icon-btn nav-burger"
          aria-expanded={open}
          aria-label={t('nav.burger')}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <ul className="nav-panel">
          {links.map(([k, to]) => (
            <li key={k}><NavLink to={to} onClick={close} className={({ isActive }) => (isActive ? 'active' : undefined)}>{t(k)}</NavLink></li>
          ))}
          <li>
            <button type="button" className="btn-order" onClick={() => { close(); navigate('/contact#reserve'); }}>{t('nav.order')}</button>
          </li>
        </ul>
      )}
    </header>
  );
}

export default Navbar;
