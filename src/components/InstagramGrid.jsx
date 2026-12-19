import { Camera } from 'lucide-react';
import { Img } from './Img';
import { restaurant } from '../data/restaurant';
import { useI18n } from '../i18n/I18nContext';

const TILES = [1, 2, 3, 4, 5, 6];

/** Static 3:2 grid of local social photos — no API or third-party script. */
export function InstagramGrid() {
  const { t, pick } = useI18n();
  const handle = restaurant.socials.instagram.split('/').filter(Boolean).pop().replace(/^@/, '');
  return (
    <div className="insta">
      <div className="insta-head">
        <h2 className="h2">{t('about.instagram')} <span className="insta-handle">@{handle}</span></h2>
        <a className="btn-ghost" href={restaurant.socials.instagram} target="_blank" rel="noreferrer" aria-label={t('about.followButton')}>
          <Camera size={16} aria-hidden="true" /> {t('about.followButton')}
        </a>
      </div>
      <div className="insta-grid">
        {TILES.map((n) => (
          <a key={n} className="insta-tile" href={restaurant.socials.instagram} target="_blank" rel="noreferrer" aria-label={t('about.instagramTile', { n })}>
            <Img src={`/images/social/${n}.jpg`} alt={t('about.instagramTile', { n })} label={pick({ en: `Social ${n}`, fr: `Social ${n}` })} width="600" height="600" className="insta-img" />
            <Camera className="insta-icon" size={20} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default InstagramGrid;
