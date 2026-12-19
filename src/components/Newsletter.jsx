import { useId, useState } from 'react';
import { Copy } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { submitForm } from '../lib/forms';
import { validateFields } from '../lib/validate';
import { useI18n } from '../i18n/I18nContext';
import { useToast } from '../context/ToastContext';

const KEY = 'newsletter-subscribed';

/** Email capture with the welcome code; remembers the subscription between visits. */
export function Newsletter({ compact = false }) {
  const { t, pick } = useI18n();
  const showToast = useToast();
  const uid = useId();
  const emailId = `newsletter-email-${uid}`;
  const errorId = `newsletter-email-error-${uid}`;
  const code = restaurant.welcomeOffer.code;
  const [subscribed, setSubscribed] = useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const errors = validateFields({ email }, { email: ['required', 'email'] });
    setError(errors.email || '');
    if (errors.email) return;
    setLoading(true);
    const result = await submitForm('newsletter', { email });
    setLoading(false);
    if (!result.ok) { showToast('form.error.submit'); return; }
    try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    setSubscribed(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const el = document.createElement('textarea');
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
    }
    showToast('toast.copied');
  };

  return (
    <div className={`newsletter${compact ? ' newsletter--card' : ''}`}>
      <div className="newsletter-copy">
        <p className="eyebrow">{t('newsletter.title')}</p>
        <p>{t('newsletter.text')}</p>
        <p className="newsletter-offer">{pick(restaurant.welcomeOffer.text)} — <strong>{code}</strong></p>
      </div>
      {subscribed ? (
        <p className="newsletter-thanks" role="status">
          {t('newsletter.thanks', { code })}
          <button type="button" onClick={copy} aria-label={t('newsletter.copy')}>
            <Copy size={15} aria-hidden="true" /> {t('newsletter.copy')}
          </button>
        </p>
      ) : (
        <form className="newsletter-form" onSubmit={submit} noValidate>
          <label className="sr-only" htmlFor={emailId}>{t('newsletter.placeholder')}</label>
          <input
            id={emailId}
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
            placeholder={t('newsletter.placeholder')}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
          />
          <button type="submit" className="btn-order" disabled={loading}>{loading ? t('form.sending') : t('newsletter.button')}</button>
          {error && <small id={errorId} className="form-error" role="alert">{t(`form.error.${error}`)}</small>}
        </form>
      )}
    </div>
  );
}

export default Newsletter;
