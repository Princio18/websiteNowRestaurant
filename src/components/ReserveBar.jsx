import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { useI18n } from '../i18n/I18nContext';

/** Mobile-only sticky reserve bar. Hidden on /contact while #reserve is in view. */
export function ReserveBar() {
  const { t } = useI18n();
  const location = useLocation();
  const [reserveVisible, setReserveVisible] = useState(false);

  useEffect(() => {
    if (location.pathname !== '/contact') {
      setReserveVisible(false);
      return undefined;
    }
    const target = document.getElementById('reserve');
    if (!target) return undefined;
    const io = new IntersectionObserver(([entry]) => setReserveVisible(entry.isIntersecting), { threshold: 0.1 });
    io.observe(target);
    return () => io.disconnect();
  }, [location.pathname]);

  if (location.pathname === '/contact' && reserveVisible) return null;

  return (
    <div className="reserve-bar">
      <Link className="reserve-cta" to="/contact#reserve">{t('reserve.cta')}</Link>
      <a className="reserve-call" href={`tel:${restaurant.phone.replace(/\s/g, '')}`} aria-label={t('reserve.call')}>
        <Phone size={18} aria-hidden="true" />
      </a>
    </div>
  );
}

export default ReserveBar;
