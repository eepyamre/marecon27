import type { RefObject } from 'preact';
import { useEffect, useRef } from 'preact/hooks';

const MOBILE = '(max-width: 760px)';

const DISMISS_DISTANCE = 120;

const FLICK_VELOCITY = 0.5;
const FLICK_MIN_DISTANCE = 30;

const VELOCITY_WINDOW = 100;
const SETTLE_MS = 300;

export const useSwipeDismiss = (
  scrollerRef: RefObject<HTMLElement>,
  sheetRef: RefObject<HTMLElement>,
  onDismiss: () => void,
  enabled: boolean,
) => {
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;

  useEffect(() => {
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!enabled || !scroller || !sheet) {
      return;
    }

    let start: { x: number; y: number } | null = null;
    let pull: { y: number } | null = null;

    let samples: { y: number; t: number }[] = [];
    let dy = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const scrolled = (target: EventTarget | null) => {
      for (
        let el = target as HTMLElement | null;
        el && el !== scroller.parentElement;
        el = el.parentElement
      ) {
        if (el.scrollTop > 0) {
          return true;
        }
      }
      return false;
    };

    const settle = (transform: string) => {
      sheet.style.transition = `transform ${SETTLE_MS}ms ease-out`;
      sheet.style.transform = transform;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        sheet.style.transition = '';
        sheet.style.transform = '';
      }, SETTLE_MS);
    };

    const onStart = (e: TouchEvent) => {
      start = null;
      pull = null;
      if (
        e.touches.length !== 1 ||
        !matchMedia(MOBILE).matches ||
        scrolled(e.target)
      ) {
        return;
      }
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onMove = (e: TouchEvent) => {
      if (!start) {
        return;
      }
      const { clientX, clientY } = e.touches[0];

      if (!pull) {
        const dx = clientX - start.x;
        const down = clientY - start.y;

        if (down <= 0 || Math.abs(dx) > down) {
          start = null;
          return;
        }
        pull = { y: clientY };
        samples = [];
        clearTimeout(settleTimer);
        sheet.style.transition = 'none';
      }

      e.preventDefault();
      dy = Math.max(clientY - pull.y, 0);
      samples.push({ y: clientY, t: e.timeStamp });
      while (
        samples.length > 2 &&
        e.timeStamp - samples[0].t > VELOCITY_WINDOW
      ) {
        samples.shift();
      }
      sheet.style.transform = `translateY(${dy}px)`;
    };

    const onEnd = () => {
      if (!pull) {
        start = null;
        return;
      }
      const first = samples[0];
      const last = samples[samples.length - 1];
      const velocity =
        first && last !== first
          ? (last.y - first.y) / Math.max(last.t - first.t, 1)
          : 0;
      start = null;
      pull = null;

      if (
        dy > DISMISS_DISTANCE ||
        (velocity > FLICK_VELOCITY && dy > FLICK_MIN_DISTANCE)
      ) {
        dismissRef.current();
        settle(sheet.style.transform);
      } else {
        settle('');
      }
    };

    scroller.addEventListener('touchstart', onStart, { passive: true });
    scroller.addEventListener('touchmove', onMove, { passive: false });
    scroller.addEventListener('touchend', onEnd);
    scroller.addEventListener('touchcancel', onEnd);

    return () => {
      scroller.removeEventListener('touchstart', onStart);
      scroller.removeEventListener('touchmove', onMove);
      scroller.removeEventListener('touchend', onEnd);
      scroller.removeEventListener('touchcancel', onEnd);
    };
  }, [enabled]);
};
