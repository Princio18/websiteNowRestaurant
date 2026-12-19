const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function todayISO(now = new Date()) {
  const d = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return d.toISOString().slice(0, 10);
}

const CHECKS = {
  required: (v) => (!String(v ?? '').trim() ? 'required' : null),
  email: (v) => (String(v || '').trim() && !EMAIL.test(String(v).trim()) ? 'email' : null),
  phone: (v) => (String(v || '').trim() && String(v).replace(/\D/g, '').length < 8 ? 'phone' : null),
  date: (v, today) => (v && v < today ? 'past' : null),
};

/** Small rule-based validator shared by every form; returns { field: errorCode }. */
export function validateFields(data, rules, today = todayISO()) {
  const errors = {};
  for (const [field, checks] of Object.entries(rules)) {
    for (const check of checks) {
      const value = data[field];
      const filled = String(value ?? '').trim() !== '';
      let code = null;
      const numeric = value !== '' && !Number.isNaN(Number(value));
      const measured = numeric ? Number(value) : String(value ?? '').length;
      if (typeof check === 'string') code = CHECKS[check]?.(value, today);
      else if (check.min != null && filled && measured < check.min) code = check.code || 'min';
      else if (check.max != null && filled && measured > check.max) code = check.code || 'max';
      if (code) { errors[field] = code; break; }
    }
  }
  return errors;
}

/** Reservation validation (Task 5), kept for compatibility. */
export function validate(data, today = todayISO()) {
  return validateFields(data, {
    fullName: ['required'],
    phone: ['required', 'phone'],
    email: ['required', 'email'],
    date: ['required', 'date'],
    time: ['required'],
    guests: ['required'],
  }, today);
}

export default validate;
