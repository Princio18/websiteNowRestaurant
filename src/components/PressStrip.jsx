import { press } from '../data/reviews';
import { useI18n } from '../i18n/I18nContext';

/** Text-only press wordmarks; the quote appears on hover or keyboard focus. */
export function PressStrip() {
  const { t, pick } = useI18n();
  return (
    <div>
      <h2 className="h2">{t('about.press')}</h2>
      <div className="press-strip">
        {press.map((item) => (
          <a className="press-item" key={item.name} href={item.url} target="_blank" rel="noreferrer">
            <span className="press-name">{item.name}</span>
            <span className="press-quote">{pick(item.quote)}</span>
            {import.meta.env.DEV && item.placeholder && <span className="placeholder-badge">{t('placeholder.badge')}</span>}
          </a>
        ))}
      </div>
    </div>
  );
}

export default PressStrip;
