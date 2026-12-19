import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { reviews } from '../data/reviews';
import { useI18n } from '../i18n/I18nContext';

/** Scroll-snap carousel: arrows, dots, keyboard, swipe and 7s auto-advance. */
export function Reviews() {
  const { t, pick } = useI18n();
  const trackRef = useRef(null);
  const scrollTimer = useRef(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % reviews.length), 7000);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    el.scrollTo({ left: index * el.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
    return () => window.clearTimeout(scrollTimer.current);
  }, [index, reduced]);

  // Debounce so intermediate events from smooth programmatic scrolling do not fight the target index.
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => setIndex(Math.round(el.scrollLeft / el.clientWidth)), 160);
  };

  const move = (delta) => setIndex((i) => (i + delta + reviews.length) % reviews.length);
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
  };

  return (
    <div
      className="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    >
      <div className="reviews-head">
        <h2 className="h2">{t('about.reviews')}</h2>
        <div className="reviews-arrows">
          <button type="button" onClick={() => move(-1)} aria-label={t('about.prevReview')}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" onClick={() => move(1)} aria-label={t('about.nextReview')}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div
        className="reviews-track"
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription={t('about.carousel')}
        aria-label={t('about.reviews')}
      >
        {reviews.map((review, i) => (
          <article className="review-card card" key={review.author} aria-label={t('about.reviewOf', { n: i + 1, total: reviews.length })}>
            <div className="review-stars" aria-label={t('about.rating', { rating: review.rating })}>
              {Array.from({ length: review.rating }, (_, s) => <Star key={s} size={15} fill="currentColor" aria-hidden="true" />)}
            </div>
            <blockquote>{pick(review.text)}</blockquote>
            <p className="review-author">{review.author}</p>
            <p className="review-source">{review.source}</p>
            {import.meta.env.DEV && review.placeholder && <span className="placeholder-badge">{t('placeholder.badge')}</span>}
          </article>
        ))}
      </div>
      <div className="reviews-dots" aria-label={t('about.reviewDots')}>
        {reviews.map((review, i) => (
          <button
            key={review.author}
            type="button"
            className={i === index ? 'is-active' : undefined}
            onClick={() => setIndex(i)}
            aria-label={t('about.goToReview', { n: i + 1 })}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export default Reviews;
