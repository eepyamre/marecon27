import {
  ARCHIVE_URL,
  PANELS_FORM_LINK,
  VOLUNTEER_FORM_LINK,
} from '@/constants';
import cn from 'classnames';
import { useEffect, useRef, useState } from 'preact/hooks';

import { Timer } from '@/components';

import css from './MobileSheet.module.scss';
import type { Outline } from './outlines';

const TAP_SLOP = 6;

const SNAP_FRACTION = 0.3;

const FLICK_VELOCITY = 0.5;

interface Props {
  outlines: Outline[];
  onOpen: (outline: Outline) => void;

  hidden: boolean;
}

interface Drag {
  pointerId: number;
  startY: number;
  startTime: number;
  moved: boolean;
}

export const MobileSheet = ({ outlines, onOpen, hidden }: Props) => {
  const sheetRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);

  const [expanded, setExpanded] = useState(false);

  const [dragY, setDragY] = useState<number | null>(null);

  const travel = () => {
    const sheet = sheetRef.current;
    const header = headerRef.current;
    return sheet && header ? sheet.offsetHeight - header.offsetHeight : 0;
  };

  useEffect(() => {
    if (!expanded || hidden) {
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [expanded, hidden]);

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) {
      return;
    }
    drag.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
      startTime: e.timeStamp,
      moved: false,
    };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) {
      return;
    }
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.abs(dy) < TAP_SLOP) {
      return;
    }
    d.moved = true;

    const max = travel();
    setDragY(
      expanded
        ? Math.min(Math.max(dy, 0), max)
        : Math.max(Math.min(dy, 0), -max),
    );
  };

  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) {
      return;
    }
    drag.current = null;
    setDragY(null);

    if (!d.moved) {
      setExpanded((x) => !x);
      return;
    }

    const dy = e.clientY - d.startY;
    const velocity = dy / Math.max(e.timeStamp - d.startTime, 1);
    const far = Math.abs(dy) > travel() * SNAP_FRACTION;

    if (expanded) {
      setExpanded(!(velocity > FLICK_VELOCITY || (dy > 0 && far)));
    } else {
      setExpanded(velocity < -FLICK_VELOCITY || (dy < 0 && far));
    }
  };

  const onPointerCancel = () => {
    drag.current = null;
    setDragY(null);
  };

  const onWheel = (e: WheelEvent) => {
    if (!expanded && e.deltaY > 0) {
      setExpanded(true);
    } else if (expanded && e.deltaY < 0) {
      setExpanded(false);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setExpanded((x) => !x);
    }
  };

  const dragging = dragY !== null;

  const style = dragging
    ? {
        transform: expanded
          ? `translateY(${dragY}px)`
          : `translateY(calc(100% - var(--peek) + ${dragY}px))`,
      }
    : undefined;

  return (
    <>
      <div
        class={cn(css.scrim, { [css.scrimVisible]: expanded && !hidden })}
        onClick={() => setExpanded(false)}
      />

      <section
        ref={sheetRef}
        class={cn(css.sheet, {
          [css.expanded]: expanded,
          [css.hidden]: hidden,
          [css.dragging]: dragging,
        })}
        style={style}
        aria-label="Menu"
        inert={hidden}
      >
        <div class={css.behind} />
        <div class={css.behind} />
        <div class={css.paper}>
          <div
            ref={headerRef}
            class={css.header}
            role="button"
            tabIndex={0}
            aria-expanded={expanded}
            aria-controls="mobile-sheet-menu"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onWheel={onWheel}
            onKeyDown={onKeyDown}
          >
            <span class={css.grip} />
            <div class={css.countdown}>
              Con starts in <Timer />
            </div>
          </div>

          <div class={css.body} id="mobile-sheet-menu" inert={!expanded}>
            <nav class={css.menu}>
              {PANELS_FORM_LINK && (
                <a
                  class={css.item}
                  href={VOLUNTEER_FORM_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span class={css.keyTitle}>Panel application</span>
                </a>
              )}
              {VOLUNTEER_FORM_LINK && (
                <a
                  class={css.item}
                  href={VOLUNTEER_FORM_LINK}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span class={css.keyTitle}>Volunteer</span>
                </a>
              )}
              {outlines.map((outline, i) => {
                if (!outline.label) {
                  return null;
                }

                return outline.url || outline.href ? (
                  <a
                    key={i}
                    class={css.item}
                    href={outline.url ?? outline.href}
                    {...(outline.href && {
                      target: '_blank',
                      rel: 'noreferrer',
                    })}
                  >
                    {outline.label}
                  </a>
                ) : (
                  <button
                    key={i}
                    type="button"
                    class={css.item}
                    onClick={() => onOpen(outline)}
                  >
                    {outline.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </section>
    </>
  );
};
