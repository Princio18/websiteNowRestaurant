import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { courses } from '../data/courses';
import { DISH, RING, STEP } from '../config';
import { useI18n } from '../i18n/I18nContext';
import { useAudioContext } from '../context/ToastContext';

/**
 * The rotating Lazy Susan. The rotation is applied imperatively to `rotRef` by useTurntable.
 * Dish buttons live INSIDE the rotating layer (positions computed at theta = 0, dish 0 at 12 o'clock).
 */
export function TableStage({ rotRef, stageRef, bind, index, ready, onReady, onSelect, hold, release }) {
  const { t, pick } = useI18n();
  const audio = useAudioContext();
  const imgRef = useRef(null);
  const fired = useRef(false);
  const [hint, setHint] = useState(false);

  // Autoplay-blocked hint under the table button for 6 s; disappears at the first interaction.
  useEffect(() => {
    if (!audio.blocked || audio.playing) { setHint(false); return undefined; }
    setHint(true);
    const id = window.setTimeout(() => setHint(false), 6000);
    return () => window.clearTimeout(id);
  }, [audio.blocked, audio.playing]);

  useEffect(() => {
    if (!hint) return undefined;
    const hide = () => setHint(false);
    window.addEventListener('pointerdown', hide, { passive: true, once: true });
    window.addEventListener('keydown', hide, { passive: true, once: true });
    window.addEventListener('touchend', hide, { passive: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', hide);
      window.removeEventListener('keydown', hide);
      window.removeEventListener('touchend', hide);
    };
  }, [hint]);

  const done = useCallback(() => {
    if (fired.current) return;
    fired.current = true;
    const im = imgRef.current;
    const p = im && im.decode ? im.decode().catch(() => {}) : Promise.resolve();
    p.then(onReady);
  }, [onReady]);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth) done();
  }, [done]);

  return (
    <div className="table-zoom">
      <div className="table-shadow" aria-hidden="true" />
      <div className="table-stage" ref={stageRef} role="group" aria-label={t('table.label')} {...bind}>
        <div className={`table-rot${ready ? ' is-ready' : ''}`} ref={rotRef}>
          <picture>
            <source srcSet="/table_with_food_2400.webp" type="image/webp" />
            <img ref={imgRef} src="/table_with_food_4K.png" alt="" width="2400" height="2400" loading="lazy" decoding="async" draggable={false} onLoad={done} />
          </picture>
          {courses.map((c, i) => {
            const a = ((-90 + i * STEP) * Math.PI) / 180;
            return (
              <button
                key={c.id}
                type="button"
                className={`dish-hit${i === index ? ' is-active' : ''}`}
                style={{
                  left: `${50 + RING * 100 * Math.cos(a)}%`,
                  top: `${50 + RING * 100 * Math.sin(a)}%`,
                  width: `${DISH * 100}%`,
                  height: `${DISH * 100}%`,
                }}
                aria-label={pick(c.title).replaceAll('*', '')}
                onPointerEnter={(e) => { if (e.pointerType !== 'touch') hold('hover'); }}
                onPointerLeave={(e) => { if (e.pointerType !== 'touch') release('hover'); }}
                onFocus={() => hold('focus')}
                onBlur={() => release('focus')}
                onClick={() => onSelect(i)}
              />
            );
          })}
        </div>
        <div className="table-audio">
          <button
            type="button"
            className={`icon-btn audio-btn${audio.playing ? ' is-playing' : ''}`}
            aria-label={audio.playing ? t('audio.pause') : t('audio.play')}
            aria-pressed={audio.playing}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); audio.toggle(); }}
          >
            {audio.playing ? <Pause size={18} /> : <Play size={18} />}
            {audio.playing && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}
          </button>
          <span className={`audio-hint${hint ? ' is-visible' : ''}`} role="status">{t('audio.hint')}</span>
        </div>
        <div className="table-light" aria-hidden="true" />
      </div>
    </div>
  );
}

export default TableStage;
