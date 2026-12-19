import { RotateCcw } from 'lucide-react';
import { courses } from '../data/courses';
import { N } from '../config';
import { useI18n } from '../i18n/I18nContext';
import { PriceTween } from './PriceTween';

/** Renders "plain *italic* plain" with the starred parts in <em>. */
export function renderTitle(text) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>));
}

export function CourseInfo({ index, wine, onWine, onNext, onBook }) {
  const { t, pick } = useI18n();
  const course = courses[index];
  if (!course) return null;
  const price = course.price + (wine ? course.wine.price : 0);

  return (
    <section className="col" aria-label={pick(course.title).replaceAll('*', '')}>
      <p className="kicker" aria-live="polite">
        <span>{t('course.label', { n: index + 1, total: N })}</span>
        <span className="dashes" aria-hidden="true">
          {courses.map((c, i) => <span key={c.id} className={`dash${i === index ? ' on' : ''}`} />)}
        </span>
      </p>

      <h1 key={`t${index}`} className="title rise" style={{ '--i': 0 }}>{renderTitle(pick(course.title))}</h1>
      <p key={`d${index}`} className="desc rise" style={{ '--i': 1 }}>{pick(course.description)}</p>

      <div key={`a${index}`} className="actions rise" style={{ '--i': 2 }}>
        <label className="wine-toggle">
          <button
            type="button"
            role="switch"
            aria-checked={wine}
            aria-label={t('hero.wine')}
            className="switch"
            onClick={() => onWine(!wine)}
          />
          <span>{t('hero.wine')}</span>
        </label>
        <button type="button" className="btn-ghost" onClick={onBook}>{t('hero.book')}</button>
        <span className="price">
          <PriceTween value={price} /> {t('hero.perGuest')}
        </span>
      </div>

      <button type="button" className="btn-ghost replay" onClick={onNext}>
        <RotateCcw size={16} aria-hidden="true" />
        <span>{t('hero.replay')}</span>
      </button>
    </section>
  );
}

export default CourseInfo;
