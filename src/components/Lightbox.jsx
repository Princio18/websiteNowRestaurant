import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Img } from './Img';
import { useI18n } from '../i18n/I18nContext';

/** Accessible image viewer: Escape/arrows, swipe, focus trap and scroll lock. */
export function Lightbox({ images, index, onClose, onNavigate }) {
  const { t, pick } = useI18n();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(0);

  useEffect(() => {
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = oldOverflow;
      if (previous?.isConnected) previous.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); onNavigate((i) => (i + 1) % images.length); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); onNavigate((i) => (i - 1 + images.length) % images.length); }
      else if (e.key === 'Tab') {
        const buttons = [...(dialogRef.current?.querySelectorAll('button') || [])];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate, images.length]);

  const current = images[index];
  const go = (delta) => onNavigate((i) => (i + delta + images.length) % images.length);
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
  };

  return (
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t('room.lightbox')}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label={t('room.close')}>
        <X size={20} aria-hidden="true" />
      </button>
      <button type="button" className="lightbox-nav lightbox-prev" onClick={() => go(-1)} aria-label={t('room.prev')}>
        <ChevronLeft size={26} aria-hidden="true" />
      </button>
      <Img src={current.src} alt={pick(current.label)} label={pick(current.label)} width="1200" height="800" className="lightbox-img" loading="eager" />
      <button type="button" className="lightbox-nav lightbox-next" onClick={() => go(1)} aria-label={t('room.next')}>
        <ChevronRight size={26} aria-hidden="true" />
      </button>
      <p className="lightbox-counter">{t('room.imageCounter', { n: index + 1, total: images.length })}</p>
    </div>
  );
}

export default Lightbox;
