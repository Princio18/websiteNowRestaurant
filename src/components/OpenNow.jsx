import { useEffect, useState } from 'react';
import { restaurant } from '../data/restaurant';
import { getOpenStatus, zonedParts } from '../lib/openNow';
import { useI18n } from '../i18n/I18nContext';

/** Live opening status pill: green open, amber closing soon, red closed. */
export function OpenNow({ showAddress = true }) {
  const { t, lang } = useI18n();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const status = getOpenStatus(now, restaurant.hours, restaurant.timezone);
  const { day, minutes } = zonedParts(now, restaurant.timezone);
  const left = status.open ? (status.closesAt.minutes - minutes + 1440) % 1440 : Infinity;
  const tone = status.open ? (left <= 60 ? 'soon' : 'open') : 'closed';

  const formatTime = ({ minutes: m }) => {
    const total = m % 1440;
    if (lang === 'fr') {
      const hh = Math.floor(total / 60);
      const mm = total % 60;
      return `${hh}h${mm ? String(mm).padStart(2, '0') : ''}`;
    }
    const hour = total % 720 === 0 ? 12 : total % 720;
    const mm = total % 60;
    return mm ? `${hour}:${String(mm).padStart(2, '0')} ${total >= 720 ? 'pm' : 'am'}` : `${hour} ${total >= 720 ? 'pm' : 'am'}`;
  };

  let text;
  if (status.open) {
    text = left <= 60
      ? t('open.closingSoon', { time: formatTime(status.closesAt) })
      : t('open.until', { time: formatTime(status.closesAt) });
  } else if (status.opensAt) {
    text = t(status.nextOpenDay !== day ? 'open.tomorrow' : 'open.later', { time: formatTime(status.opensAt) });
  } else {
    text = t('open.noTimes');
  }

  const address = [restaurant.address.street, restaurant.address.city].join(', ');
  return (
    <span className={`open-now open-now--${tone}`} aria-live="polite">
      <span className="open-dot" aria-hidden="true" />
      <span>{text}</span>
      {showAddress && <span className="open-address">{address}</span>}
    </span>
  );
}

export default OpenNow;
