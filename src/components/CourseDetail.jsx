import { ArrowLeft, Asterisk, Minus, Plus } from 'lucide-react';
import { courses } from '../data/courses';
import { PRICE_DELTAS } from '../config';
import { useI18n } from '../i18n/I18nContext';
import { PriceTween } from './PriceTween';
import { renderTitle } from './CourseInfo';

/** Price delta of one selection. mode: 'plus' | 'minus' | 'swap' */
export function deltaOf(opt, mode) {
  if (mode === 'minus') return opt.remove ?? PRICE_DELTAS.remove;
  if (mode === 'swap' && opt.replaces) return opt.swap ?? PRICE_DELTAS.swap;
  return opt.add ?? PRICE_DELTAS.add; // plus, or swap without anything to replace
}

export function customizationTotal(course, picks = {}) {
  return Object.entries(picks).reduce((sum, [i, mode]) => sum + deltaOf(course.options[i], mode), 0);
}

export function CourseDetail({ index, wine, picks, onPick, onBack }) {
  const { t, pick } = useI18n();
  const course = courses[index];
  if (!course) return null;

  const total = course.price + (wine ? course.wine.price : 0) + customizationTotal(course, picks);

  const summary = Object.entries(picks)
    .map(([i, mode]) => {
      const o = course.options[i];
      const label = pick(o.label);
      const from = o.replaces ? pick(o.replaces) : null;
      if (mode === 'minus') return `− ${from}`;
      if (mode === 'swap' && from) return `${from} → ${label}`;
      return `+ ${label}`;
    })
    .join('  ·  ');

  const modes = [
    { key: 'plus', Icon: Plus },
    { key: 'minus', Icon: Minus },
    { key: 'swap', Icon: Asterisk },
  ];

  return (
    <section className="col detail" aria-label={pick(course.title).replaceAll('*', '')}>
      <button type="button" className="btn-ghost back rise" style={{ '--i': 0 }} onClick={onBack}>
        <ArrowLeft size={18} aria-hidden="true" /> {t('detail.back')}
      </button>

      <h1 className="title title--sm rise" style={{ '--i': 1 }}>{renderTitle(pick(course.title))}</h1>
      <p className="desc rise" style={{ '--i': 2 }}>{pick(course.description)}</p>

      <div className="customize rise" style={{ '--i': 3 }}>
        <h2 className="customize-h">{t('detail.customize')}</h2>
        <div className="bubbles">
          {course.options.map((o, i) => {
            const selected = picks[i];
            const label = pick(o.label);
            const from = o.replaces ? pick(o.replaces) : '';
            return (
              <div key={i} className={`bubble${selected ? ' is-selected' : ''}`}>
                <span className="bubble-btns">
                  {modes.map(({ key, Icon }) => {
                    const disabled = key === 'minus' && !o.replaces;
                    const aria =
                      key === 'plus' ? t('detail.add', { label })
                      : key === 'minus' ? (o.replaces ? t('detail.remove', { label: from }) : t('detail.nothingToRemove'))
                      : o.replaces ? t('detail.swap', { from, label }) : t('detail.add', { label });
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`mode${selected === key ? ' on' : ''}`}
                        aria-pressed={selected === key}
                        aria-label={aria}
                        title={aria}
                        disabled={disabled}
                        onClick={() => onPick(i, selected === key ? null : key)}
                      >
                        <Icon size={15} strokeWidth={2.4} aria-hidden="true" />
                      </button>
                    );
                  })}
                </span>
                <span className="bubble-label">{label}</span>
              </div>
            );
          })}
        </div>
        <p className="summary" aria-live="polite">{summary || t('detail.summary.empty')}</p>
      </div>

      <div className="rule" />

      <dl className="meta rise" style={{ '--i': 4 }}>
        <div className="meta-row">
          <dt>{t('detail.chef')}</dt>
          <dd>{course.chef}</dd>
        </div>
        <div className={`meta-row${wine ? '' : ' is-off'}`}>
          <dt>{t('detail.wine')}</dt>
          <dd>
            {course.wine.name} · ${course.wine.price}
            {!wine && <small> ({t('detail.notIncluded')})</small>}
          </dd>
        </div>
        <div className="meta-row meta-total">
          <dt>{t('detail.total')}</dt>
          <dd><PriceTween value={total} /></dd>
        </div>
      </dl>

      <div className="signature" aria-hidden="true">{t('nav.logo')}</div>
    </section>
  );
}

export default CourseDetail;
