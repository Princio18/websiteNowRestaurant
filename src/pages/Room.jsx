import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, Armchair, CarFront, Sparkles, Wind } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { Img } from '../components/Img';
import { AmbienceVideo } from '../components/AmbienceVideo';
import { Lightbox } from '../components/Lightbox';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

const PHOTOS = [1, 2, 3, 4, 5, 6, 7, 8];

export function Room() {
  const { t } = useI18n();
  usePageMeta({ title: t('page.room.title'), description: t('meta.room.description') });
  const [lightbox, setLightbox] = useState(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const images = PHOTOS.map((n) => ({
    src: `/images/room-${n}.jpg`,
    label: { en: t('room.photo', { n }), fr: t('room.photo', { n }) },
  }));
  const facts = [
    { icon: Armchair, text: t('room.factCapacity') },
    { icon: Sparkles, text: t('room.factPrivate') },
    { icon: Wind, text: t('room.factComfort') },
    { icon: CarFront, text: t('room.factParking') },
  ];

  return (
    <>
      <PageHeader
        title={{ en: t('page.room.title'), fr: t('page.room.title') }}
        subtitle={{ en: t('page.room.sub'), fr: t('page.room.sub') }}
      />

      <Reveal as="section" className="section room-hero"><AmbienceVideo /></Reveal>

      <Reveal as="section" className="section room-facts">
        <div className="room-facts-grid">
          {facts.map(({ icon: Icon, text }) => (
            <div className="room-fact" key={text}>
              <Icon size={24} aria-hidden="true" />
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="room-access"><Accessibility size={15} aria-hidden="true" /> {t('room.accessNote')}</p>
      </Reveal>

      <Reveal as="section" className="section room-gallery">
        <h2 className="h2">{t('room.gallery')}</h2>
        <div className="room-grid">
          {images.map((image, i) => (
            <button key={image.src} type="button" className="room-tile" onClick={() => setLightbox(i)} aria-label={t('room.openPhoto', { n: i + 1 })}>
              <Img src={image.src} alt={t('room.photo', { n: i + 1 })} label={t('room.photo', { n: i + 1 })} width="1200" height="800" className="room-img" />
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section room-private">
        <div>
          <p className="eyebrow">{t('room.privateKicker')}</p>
          <h2 className="h2">{t('room.privateTitle')}</h2>
          <p>{t('room.privateText')}</p>
        </div>
        <Link className="btn-ghost" to="/events">{t('room.privateButton')}</Link>
      </Reveal>

      {lightbox !== null && (
        <Lightbox images={images} index={lightbox} onClose={closeLightbox} onNavigate={setLightbox} />
      )}
    </>
  );
}

export default Room;
