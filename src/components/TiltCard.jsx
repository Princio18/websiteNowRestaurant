import { useRef } from 'react';

/** Subtle pointer-follow tilt with a gold glare; disabled for touch and reduced motion. */
export function TiltCard({ children, className = '', ...rest }) {
  const ref = useRef(null);
  const frame = useRef(0);

  const enabled = () => (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const onMove = (e) => {
    if (!enabled()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
      el.style.setProperty('--tilt-x', `${((0.5 - y) * 10).toFixed(2)}deg`);
      el.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    });
  };

  const onEnter = () => {
    if (enabled()) ref.current?.classList.add('is-tilting');
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.classList.remove('is-tilting');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '50%');
  };

  return (
    <div
      ref={ref}
      className={`tilt card ${className}`.trim()}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </div>
  );
}

export default TiltCard;
