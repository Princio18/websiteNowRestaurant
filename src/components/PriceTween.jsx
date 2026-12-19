import { useEffect, useRef, useState } from 'react';

/** Number that glides to its new value (400ms, ease-out). */
export function PriceTween({ value, duration = 400, prefix = '$' }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const a = from.current;
    if (a === value) return undefined;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const e = 1 - (1 - p) ** 3;
      const v = a + (value - a) * e;
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  const n = Math.round(shown);
  return <span className="price-num">{n < 0 ? '-' : ''}{prefix}{Math.abs(n).toLocaleString('en-US')}</span>;
}

export default PriceTween;
