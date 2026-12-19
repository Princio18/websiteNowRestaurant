import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { OpenNow } from '../components/OpenNow';
import { useI18n } from '../i18n/I18nContext';
import { useToast } from '../context/ToastContext';
import { restaurant } from '../data/restaurant';
import { zonedParts } from '../lib/openNow';
import { submitForm } from '../lib/forms';
import { todayISO, validate } from '../lib/validate';
import { usePageMeta } from '../hooks/usePageMeta';

const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const OCCASIONS = ['none', 'birthday', 'anniversary', 'business'];

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="contact-card card">
      <p className="eyebrow"><Icon size={15} aria-hidden="true" /> {title}</p>
      <div className="contact-card-body">{children}</div>
    </div>
  );
}

function hoursForDate(date) {
  if (!date) return [];
  const day = new Date(`${date}T12:00:00`).getDay();
  return restaurant.hours[(day + 6) % 7] || [];
}

function timeOptions(date, t) {
  const ranges = hoursForDate(date);
  if (!ranges.length) return [];
  const options = [];
  for (const { open, close } of ranges) {
    const [oh, om] = open.split(':').map(Number);
    const [ch, cm] = close.split(':').map(Number);
    let cur = oh * 60 + om;
    const end = ch * 60 + cm <= cur ? ch * 60 + cm + 1440 : ch * 60 + cm;
    while (cur < end) {
      const total = cur % 1440;
      const h = String(Math.floor(total / 60)).padStart(2, '0');
      const m = String(total % 60).padStart(2, '0');
      options.push({ value: `${h}:${m}`, label: `${h}:${m}` });
      cur += 30;
    }
  }
  return options;
}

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

export function Contact() {
  const { t, lang, pick } = useI18n();
  usePageMeta({ title: t('page.contact.title'), description: t('meta.contact.description') });
  const showToast = useToast();
  const location = useLocation();
  const today = todayISO();
  const { day: todayIndex } = zonedParts(new Date(), restaurant.timezone);
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', date: '', time: '', guests: '', occasion: 'none', notes: '', company: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);
  const options = useMemo(() => timeOptions(form.date, t), [form.date, t]);

  useEffect(() => {
    if (location.hash === '#reserve') {
      window.setTimeout(() => document.getElementById('reserve')?.scrollIntoView({ behavior: 'smooth' }), 0);
    }
  }, [location.hash]);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === 'date') next.time = '';
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.company) return;
    const found = validate(form, today);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setLoading(true);
    const result = await submitForm('reservation', form);
    setLoading(false);
    if (!result.ok) {
      showToast('form.error.submit');
      return;
    }
    setDone(form);
  };

  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.mapQuery)}`;
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${restaurant.lon - 0.02}%2C${restaurant.lat - 0.01}%2C${restaurant.lon + 0.02}%2C${restaurant.lat + 0.01}&layer=mapnik&marker=${restaurant.lat}%2C${restaurant.lon}`;

  return (
    <>
      <PageHeader title={{ en: t('page.contact.title'), fr: t('page.contact.title') }} subtitle={{ en: t('page.contact.sub'), fr: t('page.contact.sub') }} />
      <div className="contact-grid section">
        <div className="contact-info">
          <InfoCard icon={MapPin} title={t('form.visit')}>
            <p>{restaurant.address.street}</p>
            <p>{restaurant.address.city}, {restaurant.address.country}</p>
            <a href={maps} target="_blank" rel="noreferrer">{t('form.directions')} <ExternalLink size={13} aria-hidden="true" /></a>
          </InfoCard>
          <InfoCard icon={Phone} title={t('form.call')}>
            <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a>
          </InfoCard>
          <InfoCard icon={Mail} title={t('form.email')}>
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
          </InfoCard>
          <InfoCard icon={CheckCircle2} title={t('footer.hours')}>
            <table className="hours-table">
              <tbody>
                {restaurant.hours.map((ranges, i) => (
                  <tr key={DAY_KEYS[i]} className={i === todayIndex ? 'is-today' : ''}>
                    <th scope="row">{t(`day.${DAY_KEYS[i]}`)}</th>
                    <td>{ranges.length ? ranges.map((r) => `${r.open}–${r.close}`).join(', ') : t('footer.closed')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <OpenNow showAddress={false} />
          </InfoCard>
          <InfoCard icon={MapPin} title={t('form.access')}>
            <p>{t('form.accessNote')}</p>
          </InfoCard>
        </div>
        <div className="contact-map">
          <iframe title={t('form.mapTitle')} src={osm} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>

      <section id="reserve" className="reserve-section section">
        <p className="eyebrow">{t('form.kicker')}</p>
        <h2 className="h2">{t('form.title')}</h2>
        {done ? (
          <div className="reserve-confirm card" role="status">
            <CheckCircle2 size={34} aria-hidden="true" />
            <h3>{t('form.confirmed')}</h3>
            <p>{t('form.confirmText')}</p>
            <dl className="confirm-summary">
              <div><dt>{t('form.name')}</dt><dd>{done.fullName}</dd></div>
              <div><dt>{t('form.date')}</dt><dd>{done.date} · {done.time}</dd></div>
              <div><dt>{t('form.guests')}</dt><dd>{done.guests}</dd></div>
              <div><dt>{t('form.email')}</dt><dd>{done.email}</dd></div>
            </dl>
            <button type="button" className="btn-ghost" onClick={() => { setDone(null); setForm({ fullName: '', phone: '', email: '', date: '', time: '', guests: '', occasion: 'none', notes: '', company: '' }); }}>
              {t('form.another')}
            </button>
          </div>
        ) : (
          <form className="reserve-form card" onSubmit={submit} noValidate>
            <div className="form-grid">
              <Field id="f-fullName" label={t('form.name')} error={errors.fullName} t={t}>
                <input id="f-fullName" value={form.fullName} onChange={set('fullName')} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'f-fullName-error' : undefined} autoComplete="name" />
              </Field>
              <Field id="f-phone" label={t('form.phone')} error={errors.phone} t={t}>
                <input id="f-phone" type="tel" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'f-phone-error' : undefined} autoComplete="tel" />
              </Field>
              <Field id="f-email" label={t('form.email')} error={errors.email} t={t}>
                <input id="f-email" type="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'f-email-error' : undefined} autoComplete="email" />
              </Field>
              <Field id="f-date" label={t('form.date')} error={errors.date} t={t}>
                <input id="f-date" type="date" min={today} value={form.date} onChange={set('date')} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'f-date-error' : undefined} />
              </Field>
              <Field id="f-time" label={t('form.time')} error={errors.time} t={t} hint={options.length ? undefined : t('form.closedDay')}>
                <select id="f-time" value={form.time} onChange={set('time')} disabled={!options.length} aria-invalid={!!errors.time} aria-describedby={errors.time ? 'f-time-error' : undefined}>
                  <option value="">{t('form.selectTime')}</option>
                  {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </Field>
              <Field id="f-guests" label={t('form.guests')} error={errors.guests} t={t} hint={t('form.moreGuests')}>
                <input id="f-guests" type="number" min="1" max="12" value={form.guests} onChange={set('guests')} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? 'f-guests-error' : undefined} />
              </Field>
              <Field id="f-occasion" label={t('form.occasion')} error={undefined} t={t}>
                <select id="f-occasion" value={form.occasion} onChange={set('occasion')}>
                  {OCCASIONS.map((o) => <option key={o} value={o}>{t(`occasion.${o}`)}</option>)}
                </select>
              </Field>
              <Field id="f-notes" label={t('form.notes')} error={undefined} t={t}>
                <textarea id="f-notes" rows="3" value={form.notes} onChange={set('notes')} />
              </Field>
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="f-company">Company</label>
              <input id="f-company" value={form.company} onChange={set('company')} tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" className="btn-order" disabled={loading}>{loading ? t('form.sending') : t('form.submit')}</button>
          </form>
        )}
        <p className="form-footnote">{t('form.demoNote')} <Link to="/legal">{t('page.legal.title')}</Link></p>
      </section>
    </>
  );
}

export default Contact;
