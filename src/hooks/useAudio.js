import { useCallback, useEffect, useRef, useState } from 'react';
import { AUDIO_FADE_IN_MS, AUDIO_FADE_OUT_MS, AUDIO_SRC, AUDIO_VOLUME } from '../config';

const PAUSED_KEY = 'audio-paused';
const easeOut = (p) => 1 - (1 - p) ** 3;

const readPaused = () => {
  try { return sessionStorage.getItem(PAUSED_KEY) === '1'; } catch { return false; }
};
const writePaused = (v) => {
  try {
    if (v) sessionStorage.setItem(PAUSED_KEY, '1');
    else sessionStorage.removeItem(PAUSED_KEY);
  } catch { /* storage unavailable */ }
};

/** Single looping audio element owned by Layout; never restarts on route changes. */
export function useAudio() {
  const audioRef = useRef(null);
  const fadeRef = useRef(0);
  const fadeSeqRef = useRef(0);
  const playingRef = useRef(false);
  const wantedRef = useRef(false); // true if playing before the tab became hidden
  const listenersRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    fadeRef.current = 0;
    fadeSeqRef.current += 1;
  }, []);

  const fadeTo = useCallback((to, duration, done) => {
    cancelFade();
    const seq = fadeSeqRef.current;
    const audio = audioRef.current;
    if (!audio) { done?.(); return; }
    const from = audio.volume;
    if (duration <= 0 || Math.abs(to - from) < 0.001) {
      audio.volume = to;
      done?.();
      return;
    }
    const t0 = performance.now();
    const frame = (now) => {
      if (seq !== fadeSeqRef.current || audioRef.current !== audio) return;
      const p = Math.min(1, Math.max(0, (now - t0) / duration));
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * easeOut(p)));
      if (p < 1) fadeRef.current = requestAnimationFrame(frame);
      else { fadeRef.current = 0; done?.(); }
    };
    fadeRef.current = requestAnimationFrame(frame);
  }, [cancelFade]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    cancelFade();
    try { await audio.play(); } catch { return false; }
    if (audioRef.current !== audio) { audio.pause(); return false; }
    playingRef.current = true;
    wantedRef.current = true;
    setPlaying(true);
    setBlocked(false);
    fadeTo(AUDIO_VOLUME, AUDIO_FADE_IN_MS);
    return true;
  }, [cancelFade, fadeTo]);

  const pause = useCallback((explicit = false) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelFade();
    playingRef.current = false;
    setPlaying(false);
    if (explicit) { wantedRef.current = false; writePaused(true); }
    fadeTo(0, AUDIO_FADE_OUT_MS, () => {
      if (audioRef.current === audio && !playingRef.current) audio.pause();
    });
  }, [cancelFade, fadeTo]);

  const toggle = useCallback(() => {
    if (playingRef.current) pause(true);
    else { writePaused(false); play(); }
  }, [pause, play]);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    let cancelled = false;
    const removeInteractions = () => {
      const fns = listenersRef.current;
      if (!fns) return;
      listenersRef.current = null;
      window.removeEventListener('pointerdown', fns.onInteract);
      window.removeEventListener('keydown', fns.onInteract);
      window.removeEventListener('touchend', fns.onInteract);
    };
    const onInteract = () => {
      removeInteractions();
      if (cancelled || readPaused()) return;
      play().then((ok) => {
        if (!cancelled && !ok) { setBlocked(true); attachInteractions(); }
      });
    };
    const attachInteractions = () => {
      if (listenersRef.current || cancelled) return;
      listenersRef.current = { onInteract };
      window.addEventListener('pointerdown', onInteract, { passive: true, once: true });
      window.addEventListener('keydown', onInteract, { passive: true, once: true });
      window.addEventListener('touchend', onInteract, { passive: true, once: true });
    };

    const onVisibility = () => {
      if (cancelled || audioRef.current !== audio) return;
      if (document.hidden) {
        const wasPlaying = playingRef.current;
        if (wasPlaying) pause(false);
        wantedRef.current = wasPlaying;
      } else if (wantedRef.current) {
        wantedRef.current = false;
        if (!readPaused()) play();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    if (!readPaused()) {
      play().then((ok) => {
        if (!cancelled && !ok) { setBlocked(true); attachInteractions(); }
      });
    } else {
      setBlocked(false);
    }

    return () => {
      cancelled = true;
      removeInteractions();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelFade();
      audio.pause();
      audio.volume = 0;
      if (audioRef.current === audio) audioRef.current = null;
      playingRef.current = false;
      wantedRef.current = false;
    };
  }, [cancelFade, pause, play]);

  return { playing, blocked, toggle };
}

export default useAudio;
