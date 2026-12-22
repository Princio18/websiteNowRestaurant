import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AUTO_INTERVAL_MS, AUTO_SETTLE_MS, AUTO_TAU,
  DRAG_THRESHOLD, DRAG_TAU, FLING_S, FLING_WINDOW_MS, INTRO_MS, INTRO_OFFSET, INTRO_TAU,
  SNAP_DELAY, STEP, TAU, WHEEL_COOLDOWN, WHEEL_GAIN, WHEEL_MAX, WHEEL_MIN_SWIPE, N,
} from '../config';

const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Lazy-Susan engine. theta = CSS rotation (deg, clockwise) of the table image.
 * Course i is in the active slot when theta = theta0 - i * STEP.
 * Each frame: theta += (target - theta) * (1 - exp(-dt / tau))  -> critically damped, no overshoot.
 * Only `transform` is written (compositor-only).
 */
export function useTurntable({ theta0, locked, reducedMotion }) {
  const rotRef = useRef(null);
  const stageRef = useRef(null);
  const [index, setIndex] = useState(0);

  const s = useRef({
    theta: theta0, target: theta0, theta0, locked, reduced: reducedMotion,
    raf: 0, last: 0, introUntil: 0, dragging: false, drag: null, suppress: false,
    wheelTimer: 0, wheelBase: null, blockUntil: 0, pending: null, index: 0,
    autoTimer: 0, autoReady: false, autoUntil: 0, holds: new Set(),
  });
  s.current.locked = locked;
  s.current.reduced = reducedMotion;

  const apply = useCallback(() => {
    const el = rotRef.current;
    if (el) el.style.transform = `rotate(${s.current.theta}deg)`;
  }, []);

  const indexAt = (theta) => mod(Math.round((s.current.theta0 - theta) / STEP), N);

  const tick = useCallback((now) => {
    const S = s.current;
    const dt = Math.min(0.05, Math.max(0.001, (now - S.last) / 1000));
    S.last = now;
    const tau = S.dragging ? DRAG_TAU
      : now < S.introUntil ? INTRO_TAU
      : S.reduced ? 0.05
      : now < S.autoUntil ? AUTO_TAU
      : TAU;
    S.theta += (S.target - S.theta) * (1 - Math.exp(-dt / tau));
    const settled = !S.dragging && Math.abs(S.target - S.theta) < 0.02;
    if (settled) S.theta = S.target;
    apply();

    const i = indexAt(S.theta);
    if (i !== S.index) { S.index = i; setIndex(i); }

    if (settled) {
      S.raf = 0;
      if (S.pending) { const cb = S.pending; S.pending = null; cb(); }
      return;
    }
    S.raf = requestAnimationFrame(tick);
  }, [apply]);

  const ensure = useCallback(() => {
    const S = s.current;
    if (!S.raf) { S.last = performance.now(); S.raf = requestAnimationFrame(tick); }
  }, [tick]);

  const snapIndexOf = (target) => Math.round((s.current.theta0 - target) / STEP);

  const step = useCallback((dir) => {
    const S = s.current;
    if (S.locked) return;
    S.target = S.theta0 - (snapIndexOf(S.target) + dir) * STEP;
    ensure();
  }, [ensure]);

  // One timer for the automatic course rotation; re-armed after every step or manual input.
  const armAuto = useCallback((delay = AUTO_INTERVAL_MS) => {
    const S = s.current;
    clearTimeout(S.autoTimer);
    S.autoTimer = 0;
    if (!S.autoReady || S.reduced || S.holds.size || S.locked || document.hidden) return;
    S.autoTimer = window.setTimeout(() => {
      S.autoTimer = 0;
      if (!S.autoReady || S.reduced || S.holds.size || S.locked || document.hidden) return;
      const introLeft = S.introUntil - performance.now();
      if (introLeft > 0) { armAuto(introLeft + 16); return; }
      // Browsers do not fire hover events when the table moves under a still cursor.
      if (stageRef.current?.querySelector('.dish-hit:hover')) { armAuto(); return; }
      S.autoUntil = performance.now() + AUTO_SETTLE_MS;
      step(1);
      armAuto();
    }, delay);
  }, [step]);

  const resetAuto = useCallback(() => {
    s.current.autoUntil = 0;
    armAuto();
  }, [armAuto]);

  const hold = useCallback((reason) => {
    const S = s.current;
    S.holds.add(reason);
    clearTimeout(S.autoTimer);
    S.autoTimer = 0;
  }, []);

  const release = useCallback((reason) => {
    const S = s.current;
    S.holds.delete(reason);
    if (!S.holds.size) armAuto();
  }, [armAuto]);

  const goTo = useCallback((i, cb) => {
    const S = s.current;
    const k = snapIndexOf(S.target);
    let diff = mod(i - k, N);
    if (diff > N / 2) diff -= N;
    S.target = S.theta0 - (k + diff) * STEP;
    S.pending = cb || null;
    ensure();
    resetAuto();
    if (Math.abs(S.target - S.theta) < 0.02 && cb) { S.pending = null; cb(); }
  }, [ensure, resetAuto]);

  const next = useCallback(() => { step(1); resetAuto(); }, [step, resetAuto]);
  const prev = useCallback(() => { step(-1); resetAuto(); }, [step, resetAuto]);

  // Called once the image is decoded: slow settling intro, then auto rotation.
  const start = useCallback(() => {
    const S = s.current;
    S.theta = S.theta0 + (S.reduced ? 0 : INTRO_OFFSET);
    S.target = S.theta0;
    S.introUntil = performance.now() + (S.reduced ? 0 : INTRO_MS);
    S.autoReady = true;
    apply();
    ensure();
    armAuto();
  }, [apply, ensure, armAuto]);

  // Breakpoint change: keep the same course in the (new) active slot.
  useEffect(() => {
    const S = s.current;
    const delta = theta0 - S.theta0;
    if (delta) { S.theta += delta; S.target += delta; S.theta0 = theta0; apply(); }
  }, [theta0, apply]);

  useEffect(() => {
    if (reducedMotion) {
      clearTimeout(s.current.autoTimer);
      s.current.autoTimer = 0;
    } else armAuto();
  }, [reducedMotion, armAuto]);

  useEffect(() => {
    if (locked) hold('locked'); else release('locked');
  }, [locked, hold, release]);

  useEffect(() => {
    const onVis = () => { if (document.hidden) hold('hidden'); else release('hidden'); };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      clearTimeout(s.current.autoTimer);
      cancelAnimationFrame(s.current.raf);
    };
  }, [hold, release]);

  // Wheel
  useEffect(() => {
    const finish = () => {
      const S = s.current;
      if (S.wheelBase === null) return;
      const delta = S.target - S.wheelBase;
      const steps = Math.abs(delta) < WHEEL_MIN_SWIPE ? 0 : Math.max(1, Math.round(Math.abs(delta) / STEP));
      S.target = S.wheelBase + Math.sign(delta) * steps * STEP;
      S.wheelBase = null;
      S.blockUntil = performance.now() + WHEEL_COOLDOWN;
      ensure();
    };
    const onWheel = (e) => {
      const S = s.current;
      if (S.locked || S.dragging) return;
      e.preventDefault();
      resetAuto();
      const now = performance.now();
      if (now < S.blockUntil) return;
      let d = e.deltaY || e.deltaX;
      if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= 100;
      if (S.wheelBase === null) S.wheelBase = S.theta0 - snapIndexOf(S.target) * STEP;
      S.target = S.target - clamp(d * WHEEL_GAIN, -WHEEL_MAX, WHEEL_MAX); // scroll down = next course
      ensure();
      clearTimeout(S.wheelTimer);
      S.wheelTimer = window.setTimeout(finish, SNAP_DELAY);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => { window.removeEventListener('wheel', onWheel); clearTimeout(s.current.wheelTimer); };
  }, [ensure, resetAuto]);

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (s.current.locked) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // Drag (pointer events). A press only becomes a drag after DRAG_THRESHOLD px so dish clicks still work.
  const angleOf = (d, x, y) => (Math.atan2(y - d.cy, x - d.cx) * 180) / Math.PI;
  const bind = {
    onPointerDown: (e) => {
      const S = s.current;
      if (S.locked || (e.pointerType === 'mouse' && e.button !== 0)) return;
      hold('drag');
      const r = stageRef.current.getBoundingClientRect();
      S.drag = {
        id: e.pointerId, x0: e.clientX, y0: e.clientY, cx: r.left + r.width / 2, cy: r.top + r.height / 2,
        moved: false, acc: 0, last: 0, startTheta: 0, samples: [],
      };
    },
    onPointerMove: (e) => {
      const S = s.current; const d = S.drag;
      if (!d || d.id !== e.pointerId) return;
      if (!d.moved) {
        if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < DRAG_THRESHOLD) return;
        d.moved = true; S.dragging = true; S.wheelBase = null; S.autoUntil = 0;
        d.startTheta = S.theta; d.last = angleOf(d, e.clientX, e.clientY);
        try { stageRef.current.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        stageRef.current.classList.add('is-dragging');
      }
      const a = angleOf(d, e.clientX, e.clientY);
      let delta = a - d.last;
      if (delta > 180) delta -= 360; else if (delta < -180) delta += 360;
      d.last = a; d.acc += delta;
      S.target = d.startTheta + d.acc;
      const now = performance.now();
      d.samples.push({ t: now, v: S.target });
      while (d.samples.length && now - d.samples[0].t > FLING_WINDOW_MS) d.samples.shift();
      ensure();
    },
    onPointerUp: (e) => endDrag(e),
    onPointerCancel: (e) => endDrag(e),
    onClickCapture: (e) => {
      if (s.current.suppress) { e.preventDefault(); e.stopPropagation(); }
    },
  };

  function endDrag(e) {
    const S = s.current; const d = S.drag;
    if (!d || d.id !== e.pointerId) return;
    S.drag = null;
    release('drag');
    if (!d.moved) return;
    S.dragging = false;
    stageRef.current?.classList.remove('is-dragging');
    try { stageRef.current.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    const sm = d.samples;
    let v = 0;
    if (sm.length > 1) {
      const dtm = sm[sm.length - 1].t - sm[0].t;
      if (dtm > 0) v = ((sm[sm.length - 1].v - sm[0].v) / dtm) * 1000; // deg/s
    }
    const projected = S.target + v * FLING_S;
    S.target = S.theta0 - snapIndexOf(projected) * STEP;
    S.suppress = true;
    window.setTimeout(() => { s.current.suppress = false; }, 80);
    ensure();
  }

  return { rotRef, stageRef, index, next, prev, goTo, start, bind, hold, release };
}

export default useTurntable;


