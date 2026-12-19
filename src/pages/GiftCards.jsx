import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import { useI18n } from '../i18n/I18nContext';
import { useToast } from '../context/ToastContext';
import { submitForm } from '../lib/forms';
import { todayISO, validateFields } from '../lib/validate';
import { usePageMeta } from '../hooks/usePageMeta';

const AMOUNTS = [50, 100, 200];
const EMPTY = { amount: '', recipientName: '', recipientEmail: '', senderName: '', message: '', deliveryDate: '' };

function Field({ id, label, error, t, children, hint }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <small className="form-hint">{hint}</small>}
      {error && <small id={`${id}-error`} className="form-error" role="alert">{t(`form.error.${error}`)}</small>}
    </div>
  );
}

export function GiftCards() {
  const { t } = useI18n();
  usePageMeta({ title: t('page.giftCards.title'), description: t('meta.giftCards.description') });
  const showToast = useToast();
  const today = todayISO();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };
  const inputProps = (key) => ({
    value: form[key],
    onChange: set(key),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `f-${key}-error` : undefined,
  });

  const submit = async (e) => {
    e.preventDefault();
    const found = validateFields(form, {
      amount: ['required', { min: 20, code: 'amountMin' }, { max: 1000, code: 'amountMax' }],
      recipientName: ['required'],
      recipientEmail: ['required', 'email'],
      senderName: ['required'],
      deliveryDate: ['required', 'date'],
      message: [{ max: 200, code: 'messageMax' }],
    }, today);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setLoading(true);
    const result = await submitForm('giftcard', form);
    setLoading(false);
    if (!result.ok) { showToast('form.error.submit'); return; }
    setDone(form);
  };

  return (
    <>
      <PageHeader title={{ en: t('gift.title'), fr: t('gift.title') }} subtitle={{ en: t('gift.sub'), fr: t('gift.sub') }} />
      <p className="gift-note">{t('gift.paymentNote')}</p>

      <Reveal as="section" className="section gift-layout">
        <div>
          <h2 className="h2">{t('gift.amount')}</h2>
          {done ? (
            <div className="reserve-confirm card" role="status">
              <CheckCircle2 size={34} aria-hidden="true" />
              <h3>{t('gift.confirmed')}</h3>
              <p>{t('gift.confirmText')}</p>
              <dl className="confirm-summary">
                <div><dt>{t('gift.amount')}</dt><dd>${done.amount}</dd></div>
                <div><dt>{t('gift.recipientName')}</dt><dd>{done.recipientName}</dd></div>
                <div><dt>{t('gift.recipientEmail')}</dt><dd>{done.recipientEmail}</dd></div>
                <div><dt>{t('gift.deliveryDate')}</dt><dd>{done.deliveryDate}</dd></div>
              </dl>
              <button type="button" className="btn-ghost" onClick={() => { setDone(null); setForm(EMPTY); }}>{t('gift.another')}</button>
            </div>
          ) : (
            <form className="reserve-form card" onSubmit={submit} noValidate>
              <div className="gift-chips" role="group" aria-label={t('gift.amount')}>
                {AMOUNTS.map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={`gift-chip${form.amount === String(n) ? ' is-active' : ''}`}
                    onClick={() => { setForm((f) => ({ ...f, amount: String(n) })); setErrors((p) => ({ ...p, amount: undefined })); }}
                    aria-pressed={form.amount === String(n)}
                  >
                    ${n}
                  </button>
                ))}
              </div>
              <div className="form-grid">
                <Field id="f-amount" label={t('gift.custom')} error={errors.amount} t={t}>
                  <input id="f-amount" type="number" min="20" max="1000" inputMode="numeric" {...inputProps('amount')} />
                </Field>
                <Field id="f-recipientName" label={t('gift.recipientName')} error={errors.recipientName} t={t}>
                  <input id="f-recipientName" autoComplete="name" {...inputProps('recipientName')} />
                </Field>
                <Field id="f-recipientEmail" label={t('gift.recipientEmail')} error={errors.recipientEmail} t={t}>
                  <input id="f-recipientEmail" type="email" autoComplete="email" {...inputProps('recipientEmail')} />
                </Field>
                <Field id="f-senderName" label={t('gift.senderName')} error={errors.senderName} t={t}>
                  <input id="f-senderName" autoComplete="name" {...inputProps('senderName')} />
                </Field>
                <Field id="f-deliveryDate" label={t('gift.deliveryDate')} error={errors.deliveryDate} t={t}>
                  <input id="f-deliveryDate" type="date" min={today} {...inputProps('deliveryDate')} />
                </Field>
                <Field id="f-message" label={t('gift.message')} error={errors.message} t={t} hint={t('gift.messageCounter', { n: form.message.length })}>
                  <textarea id="f-message" rows="3" maxLength="200" {...inputProps('message')} />
                </Field>
              </div>
              <button type="submit" className="btn-order" disabled={loading}>{loading ? t('form.sending') : t('gift.submit')}</button>
            </form>
          )}
        </div>

        <div className="gift-preview-wrap">
          <p className="eyebrow">{t('gift.preview')}</p>
          <TiltCard className="gift-preview">
            <span className="gift-preview-logo">{t('nav.logo')}</span>
            <span className="gift-preview-kicker">{t('gift.previewFor')}</span>
            <span className="gift-preview-name">{form.recipientName || t('gift.recipientName')}</span>
            <span className="gift-preview-amount">${form.amount || '—'}</span>
            <span className="gift-preview-message">{form.message || t('gift.defaultMessage')}</span>
            <span className="gift-preview-from">{form.senderName || t('gift.senderName')}</span>
          </TiltCard>
        </div>
      </Reveal>
    </>
  );
}

export default GiftCards;
