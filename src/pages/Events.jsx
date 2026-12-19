import { useState } from 'react';
import { Cake, Briefcase, CheckCircle2, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useI18n } from '../i18n/I18nContext';
import { useToast } from '../context/ToastContext';
import { submitForm } from '../lib/forms';
import { todayISO, validateFields } from '../lib/validate';
import { usePageMeta } from '../hooks/usePageMeta';

const CARDS = [
  { icon: Cake, title: 'events.birthdays', text: 'events.birthdaysText', from: 8 },
  { icon: Briefcase, title: 'events.business', text: 'events.businessText', from: 10 },
  { icon: Sparkles, title: 'events.private', text: 'events.privateText', from: 12 },
];
const TYPES = ['birthdays', 'business', 'private'];
const BUDGETS = ['events.budget1', 'events.budget2', 'events.budget3'];
const EMPTY = { fullName: '', email: '', phone: '', eventType: '', date: '', guests: '', budget: '', message: '' };

function Field({ id, label, error, t, children }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <small id={`${id}-error`} className="form-error" role="alert">{t(`form.error.${error}`)}</small>}
    </div>
  );
}

export function Events() {
  const { t } = useI18n();
  usePageMeta({ title: t('page.events.title'), description: t('meta.events.description') });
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
      fullName: ['required'],
      email: ['required', 'email'],
      phone: ['required', 'phone'],
      eventType: ['required'],
      date: ['required', 'date'],
      guests: ['required'],
      budget: ['required'],
      message: [{ max: 500, code: 'eventMessageMax' }],
    }, today);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setLoading(true);
    const result = await submitForm('event', form);
    setLoading(false);
    if (!result.ok) { showToast('form.error.submit'); return; }
    setDone(form);
  };

  return (
    <>
      <PageHeader title={{ en: t('events.title'), fr: t('events.title') }} subtitle={{ en: t('events.sub'), fr: t('events.sub') }} />

      <Reveal as="section" className="section events-cards">
        <div className="events-grid">
          {CARDS.map(({ icon: Icon, title, text, from }) => (
            <article className="event-card card" key={title}>
              <Icon size={28} aria-hidden="true" />
              <h2>{t(title)}</h2>
              <p>{t(text)}</p>
              <p className="eyebrow">{t('events.fromGuests', { n: from })}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="section events-request">
        <p className="eyebrow">{t('events.formKicker')}</p>
        <h2 className="h2">{t('events.formTitle')}</h2>
        {done ? (
          <div className="reserve-confirm card" role="status">
            <CheckCircle2 size={34} aria-hidden="true" />
            <h3>{t('events.confirmed')}</h3>
            <p>{t('events.confirmText')}</p>
            <dl className="confirm-summary">
              <div><dt>{t('events.name')}</dt><dd>{done.fullName}</dd></div>
              <div><dt>{t('events.type')}</dt><dd>{t(`events.${done.eventType}`)}</dd></div>
              <div><dt>{t('events.date')}</dt><dd>{done.date}</dd></div>
              <div><dt>{t('events.guests')}</dt><dd>{done.guests}</dd></div>
            </dl>
            <button type="button" className="btn-ghost" onClick={() => { setDone(null); setForm(EMPTY); }}>{t('events.another')}</button>
          </div>
        ) : (
          <form className="reserve-form card" onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="f-fullName" label={t('events.name')} error={errors.fullName} t={t}>
                <input id="f-fullName" autoComplete="name" {...inputProps('fullName')} />
              </Field>
              <Field id="f-email" label={t('events.email')} error={errors.email} t={t}>
                <input id="f-email" type="email" autoComplete="email" {...inputProps('email')} />
              </Field>
              <Field id="f-phone" label={t('events.phone')} error={errors.phone} t={t}>
                <input id="f-phone" type="tel" autoComplete="tel" {...inputProps('phone')} />
              </Field>
              <Field id="f-eventType" label={t('events.type')} error={errors.eventType} t={t}>
                <select id="f-eventType" {...inputProps('eventType')}>
                  <option value="">{t('events.selectType')}</option>
                  {TYPES.map((type) => <option key={type} value={type}>{t(`events.${type}`)}</option>)}
                </select>
              </Field>
              <Field id="f-date" label={t('events.date')} error={errors.date} t={t}>
                <input id="f-date" type="date" min={today} {...inputProps('date')} />
              </Field>
              <Field id="f-guests" label={t('events.guests')} error={errors.guests} t={t}>
                <input id="f-guests" type="number" min="1" max="60" {...inputProps('guests')} />
              </Field>
              <Field id="f-budget" label={t('events.budget')} error={errors.budget} t={t}>
                <select id="f-budget" {...inputProps('budget')}>
                  <option value="">{t('events.selectBudget')}</option>
                  {BUDGETS.map((key) => <option key={key} value={key}>{t(key)}</option>)}
                </select>
              </Field>
              <Field id="f-message" label={t('events.message')} error={errors.message} t={t}>
                <textarea id="f-message" rows="3" {...inputProps('message')} />
              </Field>
            </div>
            <button type="submit" className="btn-order" disabled={loading}>{loading ? t('form.sending') : t('events.submit')}</button>
          </form>
        )}
      </Reveal>
    </>
  );
}

export default Events;
