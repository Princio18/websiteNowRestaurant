import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { useAudio } from '../hooks/useAudio';

const ToastContext = createContext(null);

/** Small context exposing showToast to every route. */
export function ToastProvider({ children }) {
  const { t } = useI18n();
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(''), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const showToast = useCallback((key) => setToast(t(key)), [t]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const v = useContext(ToastContext);
  if (!v) throw new Error('useToast must be used inside <ToastProvider>');
  return v;
}

const DetailContext = createContext(false);

export function DetailProvider({ children }) {
  const [detail, setDetail] = useState(false);
  return <DetailContext.Provider value={[detail, setDetail]}>{children}</DetailContext.Provider>;
}

export function useDetail() {
  const v = useContext(DetailContext);
  if (!v) throw new Error('useDetail must be used inside <DetailProvider>');
  return v;
}

const AudioContext = createContext(null);

/** Exposes the single audio controller ({ playing, blocked, toggle }) via context. */
export function AudioProvider({ children }) {
  const audio = useAudio();
  return <AudioContext.Provider value={audio}>{children}</AudioContext.Provider>;
}

export function useAudioContext() {
  const v = useContext(AudioContext);
  if (!v) throw new Error('useAudioContext must be used inside <AudioProvider>');
  return v;
}

export default ToastProvider;
