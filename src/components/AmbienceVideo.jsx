import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

/** Muted ambience clip: plays only on screen, never with audio, with reduced-motion/save-data respect. */
export function AmbienceVideo() {
  const { t } = useI18n();
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [saveData, setSaveData] = useState(() => !!navigator.connection?.saveData);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [gradient, setGradient] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    const conn = navigator.connection;
    const onConn = () => setSaveData(!!conn?.saveData);
    conn?.addEventListener?.('change', onConn);
    return () => { mq.removeEventListener?.('change', update); conn?.removeEventListener?.('change', onConn); };
  }, []);

  useEffect(() => {
    if (!failed) return undefined;
    const id = window.setTimeout(() => setGradient(true), 900);
    return () => window.clearTimeout(id);
  }, [failed]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (visible && !reduced && !saveData && !userPaused) video.play().catch(() => { /* autoplay blocked */ });
    else video.pause();
  }, [visible, reduced, saveData, userPaused, failed]);

  const blocked = reduced || saveData;
  const playing = visible && !blocked && !userPaused && !failed;

  return (
    <div className="ambience" ref={wrapRef}>
      {failed ? (
        <div
          className={`ambience-fallback${gradient ? ' is-gradient' : ''}`}
          role="img"
          aria-label={t('room.ambienceTitle')}
          style={{ backgroundImage: `url('/images/ambience-poster.jpg')` }}
        />
      ) : (
        <video
          ref={videoRef}
          className="ambience-video"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/ambience-poster.jpg"
          onError={() => setFailed(true)}
        >
          <source src="/videos/ambience.webm" type="video/webm" />
          <source src="/videos/ambience.mp4" type="video/mp4" />
        </video>
      )}
      <div className="ambience-overlay" aria-hidden="true" />
      <div className="ambience-caption">
        <p className="eyebrow">{t('room.ambienceKicker')}</p>
        <h2 className="h2">{t('room.ambienceTitle')}</h2>
      </div>
      <button
        type="button"
        className="ambience-toggle"
        onClick={() => setUserPaused((p) => !p)}
        aria-label={playing ? t('room.pause') : t('room.play')}
        title={playing ? t('room.pause') : t('room.play')}
      >
        {playing ? <Pause size={17} fill="currentColor" aria-hidden="true" /> : <Play size={17} fill="currentColor" aria-hidden="true" />}
      </button>
    </div>
  );
}

export default AmbienceVideo;
