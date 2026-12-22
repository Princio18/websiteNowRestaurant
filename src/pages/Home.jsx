import { useCallback, useEffect, useState } from 'react';
import { TableStage } from '../components/TableStage';
import { CourseInfo } from '../components/CourseInfo';
import { CourseDetail } from '../components/CourseDetail';
import { OpenNow } from '../components/OpenNow';
import { useTurntable } from '../hooks/useTurntable';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useToast, useDetail } from '../context/ToastContext';
import { ACTIVE_ANGLE_DESKTOP, ACTIVE_ANGLE_MOBILE, BREAKPOINT, THETA0 } from '../config';
import { courses } from '../data/courses';
import { useI18n } from '../i18n/I18nContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function Home() {
  const { t } = useI18n();
  usePageMeta({ title: t('meta.home.title'), description: t('meta.home.description') });
  const showToast = useToast();
  const [, setDetailInLayout] = useDetail();
  const desktop = useMediaQuery(`(min-width: ${BREAKPOINT}px)`);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const theta0 = THETA0(desktop ? ACTIVE_ANGLE_DESKTOP : ACTIVE_ANGLE_MOBILE);

  const [detail, setDetailState] = useState(false);
  const setDetail = useCallback((v) => {
    setDetailState(v);
    setDetailInLayout(v);
  }, [setDetailInLayout]);
  const [wine, setWine] = useState(false);
  const [picks, setPicks] = useState({}); // { courseId: { optionIndex: 'plus' | 'minus' | 'swap' } }
  const [ready, setReady] = useState(false);

  const tt = useTurntable({ theta0, locked: detail, reducedMotion: reduced });
  const { start, goTo, next, hold, release } = tt;

  const onReady = useCallback(() => { setReady(true); start(); }, [start]);

  const closeDetail = useCallback(() => {
    setDetail(false);
    release('detail');
    release('focus');
  }, [setDetail, release]);

  const openDish = useCallback((i) => {
    if (detail) return;
    hold('detail'); // freeze auto rotation while the dish settles into the active slot
    goTo(i, () => setDetail(true));
  }, [detail, goTo, hold, setDetail]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeDetail(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeDetail]);

  const book = useCallback(() => showToast('toast.book'), [showToast]);

  const course = courses[tt.index];
  const setPick = (optIndex, mode) => {
    setPicks((all) => {
      const cur = { ...(all[course.id] || {}) };
      if (mode) cur[optIndex] = mode; else delete cur[optIndex];
      return { ...all, [course.id]: cur };
    });
  };

  return (
    <>
      {desktop && <div className="home-open"><OpenNow /></div>}
      <TableStage
        rotRef={tt.rotRef}
        stageRef={tt.stageRef}
        bind={tt.bind}
        index={tt.index}
        ready={ready}
        onReady={onReady}
        onSelect={openDish}
        hold={tt.hold}
        release={tt.release}
      />

      {detail ? (
        <CourseDetail
          index={tt.index}
          wine={wine}
          picks={picks[course.id] || {}}
          onPick={setPick}
          onBack={closeDetail}
        />
      ) : (
        <CourseInfo index={tt.index} wine={wine} onWine={setWine} onNext={next} onBook={book} />
      )}
    </>
  );
}

export default Home;
