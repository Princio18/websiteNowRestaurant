import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { messages } from './messages';

const Ctx = createContext(null);

function initialLang() {
  try {
    const s = localStorage.getItem('lang');
    if (s === 'en' || s === 'fr') return s;
  } catch { /* storage unavailable */ }
  return (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }, [lang]);

  const t = useCallback((key, vars) => {
    let s = messages[lang]?.[key] ?? messages.en[key] ?? key;
    if (vars) for (const k of Object.keys(vars)) s = s.split(`{${k}}`).join(vars[k]);
    return s;
  }, [lang]);

  // pick({en, fr}) -> text in the current language
  const pick = useCallback((o) => (o == null ? '' : typeof o === 'string' ? o : o[lang] ?? o.en), [lang]);

  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, t, pick]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useI18n must be used inside <I18nProvider>');
  return v;
}
