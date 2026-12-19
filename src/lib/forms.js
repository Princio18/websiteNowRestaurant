/** Submits a form. Uses VITE_FORM_ENDPOINT when configured, otherwise stores locally in demo mode. */
export async function submitForm(kind, payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _kind: kind }),
      });
      return { ok: response.ok };
    } catch {
      return { ok: false };
    }
  }

  // DEMO mode: no backend configured.
  await new Promise((resolve) => window.setTimeout(resolve, 700));
  try {
    const key = 'demo-submissions';
    const all = JSON.parse(localStorage.getItem(key) || '[]');
    all.push({ kind, payload, submittedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(all));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export default submitForm;
