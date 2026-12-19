import { Link } from 'react-router-dom';
import { Camera, AtSign, Music2 } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { zonedParts } from '../lib/openNow';
import { useI18n } from '../i18n/I18nContext';
import { OpenNow } from './OpenNow';
import { Newsletter } from './Newsletter';

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export function Footer() {
  const { t, pick } = useI18n();
  const { day: today } = zonedParts(new Date(), restaurant.timezone);
  const socials = [
    ['instagram', Camera, restaurant.socials.instagram],
    ['facebook', AtSign, restaurant.socials.facebook],
    ['tiktok', Music2, restaurant.socials.tiktok],
  ];

  const hours = restaurant.hours.map((ranges, i) => (
    <div key={DAY_KEYS[i]} className={`footer-hours-row${i === today ? ' is-today' : ''}`}>
      <span>{t(`day.${DAY_KEYS[i]}`)}</span>
      <span>{ranges.length ? ranges.map((r) => `${r.open}–${r.close}`).join(', ') : t('footer.closed')}</span>
    </div>
  ));

  return (
    <footer className="footer">
      <div className="container"><Newsletter /></div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">{t('nav.logo')}</p>
          <p className="footer-note">{t('footer.about')}</p>
          <p className="footer-note">{pick(restaurant.welcomeOffer.text)} — <strong>{restaurant.welcomeOffer.code}</strong></p>
        </div>
        <div>
          <p className="eyebrow">{t('footer.hours')}</p>
          <div className="footer-hours">{hours}</div>
        </div>
        <div>
          <p className="eyebrow">{t('footer.contact')}</p>
          <p className="footer-note">{restaurant.address.street}</p>
          <p className="footer-note">{restaurant.address.city}, {restaurant.address.country}</p>
          <p className="footer-note"><a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a></p>
          <p className="footer-note"><a href={`mailto:${restaurant.email}`}>{restaurant.email}</a></p>
        </div>
        <div>
          <p className="eyebrow">{t('footer.follow')}</p>
          <div className="footer-socials">
            {socials.map(([key, Icon, href]) => (
              <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={t(`social.${key}`)}>
                <Icon size={18} aria-hidden="true" /> {t(`social.${key}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <OpenNow />
        <p>© {new Date().getFullYear()} {t('nav.logo')}</p>
        <nav aria-label={t('footer.exploreNav')}>
          <Link to="/gift-cards">{t('page.giftCards.title')}</Link>
          <Link to="/events">{t('page.events.title')}</Link>
          <Link to="/legal">{t('page.legal.title')}</Link>
          <Link to="/privacy">{t('page.privacy.title')}</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
