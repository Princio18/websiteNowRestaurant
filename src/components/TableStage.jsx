import { useCallback, useEffect, useRef } from 'react';
import { courses } from '../data/courses';
import { DISH, RING, STEP } from '../config';
import { useI18n } from '../i18n/I18nContext';

/**
 * The rotating Lazy Susan. The rotation is applied imperatively to `rotRef` by useTurntable.
 * Dish buttons live INSIDE the rotating layer (positions computed at theta = 0, dish 0 at 12 o'clock).
 */
export function TableStage({ rotRef, stageRef, bind, index, ready, onReady, onSelect }) {
  const { t, pick } = useI18n();
  const imgRef = useRef(null);
  const fired = useRef(false);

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
                onClick={() => onSelect(i)}
              />
            );
          })}
        </div>
        <div className="table-light" aria-hidden="true" />
      </div>
    </div>
  );
}

export default TableStage;
