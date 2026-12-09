import {
  MERCH_LINK,
  PANELS_FORM_LINK,
  VENDORS_FORM_LINK,
  VOLUNTEER_FORM_LINK,
} from '@/constants';
import { routes } from '@/index';
import cn from 'classnames';
import { useLocation } from 'preact-iso';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'preact/hooks';

import { Timer } from '@/components';

import fullCrop1 from '@/assets/office/full-crop1.webp';
import full from '@/assets/office/full.webp';

import { MobileSheet } from './MobileSheet';
import {
  Outline,
  outlines as _outlines,
  outlinesMobile as _outlinesMobile,
} from './outlines';
import css from './styles.module.scss';
import { useSwipeDismiss } from './useSwipeDismiss';

const ALPHA_THRESHOLD = 16;
// Hit-testing doesn't need full resolution, so use a downscaled alpha map.
const MAP_WIDTH = 256;

interface AlphaMap {
  data: Uint8Array;
  w: number;
  h: number;
  // centre of the visible pixels, in % of the image
  cx: number;
  cy: number;
}

const extractAlphaMap = (src: string): Promise<AlphaMap | null> =>
  new Promise((resolve) => {
    const img = new Image();

    img.onload = () => {
      const w = MAP_WIDTH;
      const h = Math.round((w * img.naturalHeight) / img.naturalWidth);
      const canvas = document.createElement('canvas');

      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        resolve(null);
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const { data: rgba } = ctx.getImageData(0, 0, w, h);

      const data = new Uint8Array(w * h);
      let minX = w;
      let maxX = -1;
      let minY = h;
      let maxY = -1;

      for (let i = 0; i < data.length; i++) {
        data[i] = rgba[i * 4 + 3];

        if (data[i] > ALPHA_THRESHOLD) {
          const x = i % w;
          const y = Math.floor(i / w);
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }

      const cx = ((minX + maxX + 1) / 2 / w) * 100;
      const cy = ((minY + maxY + 1) / 2 / h) * 100;

      resolve({ data, w, h, cx, cy });
    };

    img.onerror = () => resolve(null);
    img.src = src;
  });

export const MainLayout = () => {
  const baseImgRef = useRef<HTMLImageElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const pageSheetRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showMerch, setShowMerch] = useState(false);

  const [alphaMaps, setAlphaMaps] = useState<(AlphaMap | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(-1);

  const { path, route } = useLocation();
  const onPage = path !== '/';

  const lastPage = useRef(routes[path] ? path : null);
  if (routes[path]) {
    lastPage.current = path;
  }
  const visit = useRef({ path, n: 0 });
  if (visit.current.path !== path) {
    visit.current = { path, n: visit.current.n + (routes[path] ? 1 : 0) };
  }
  const page = lastPage.current ? routes[lastPage.current] : null;
  const Page = page?.component;
  const board = page?.layout === 'board';

  useEffect(() => {
    const fn = () => {
      setIsMobile(window.innerWidth <= 820);
      setShowMenu(
        window.innerWidth > 820 && window.innerWidth / window.innerHeight < 1.3,
      );
      setShowMerch(
        window.innerWidth > 820 && window.innerWidth / window.innerHeight < 1,
      );
    };
    fn();
    addEventListener('resize', fn);
    return () => {
      removeEventListener('resize', fn);
    };
  }, []);

  useLayoutEffect(() => {
    if (routes[path]) {
      for (const el of [
        pagesRef.current,
        pageSheetRef.current?.querySelector('main'),
      ]) {
        el?.scrollTo({ top: 0, behavior: 'instant' });
      }
    }
  }, [path]);

  useSwipeDismiss(pagesRef, pageSheetRef, () => route('/'), onPage);

  const open = (outline: Outline) => {
    setHoveredIdx(-1);

    if (outline.url) {
      route(outline.url);
    } else if (outline.href) {
      window.open(outline.href, '_blank', 'noopener');
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => setReady(true), 250);
    return () => clearTimeout(timeout);
  }, []);

  const outlines = useMemo(() => {
    if (isMobile) return _outlinesMobile;
    return _outlines;
  }, [isMobile]);

  useEffect(() => {
    let cancelled = false;

    Promise.all(outlines.map((o) => extractAlphaMap(o.img))).then((maps) => {
      if (!cancelled) {
        setAlphaMaps(maps);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [outlines]);

  const hovered = outlines[hoveredIdx];
  const hoveredMap = alphaMaps[hoveredIdx];

  const hitTest = (e: MouseEvent) => {
    const base = baseImgRef.current;
    if (!base) {
      return -1;
    }

    const rect = base.getBoundingClientRect();
    const u = (e.clientX - rect.left) / rect.width;
    const v = (e.clientY - rect.top) / rect.height;

    if (u < 0 || v < 0 || u >= 1 || v >= 1) {
      return -1;
    }

    for (let i = alphaMaps.length - 1; i >= 0; i--) {
      const map = alphaMaps[i];
      if (
        map &&
        map.data[Math.floor(v * map.h) * map.w + Math.floor(u * map.w)] >
          ALPHA_THRESHOLD
      ) {
        return i;
      }
    }

    return -1;
  };

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        route('/');
      }
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, []);

  return (
    <div class={css.stage}>
      <header class={css.topbar}>
        <div>
          MARECON<span class={css.tm}>™</span> 2027
        </div>
      </header>

      {/* <img src={fullCrop1} alt="" class={css.backdrop} draggable={false} /> */}

      <div
        class={cn(css.images, { [css.clickable]: hoveredIdx >= 0 })}
        onMouseMove={(e) => setHoveredIdx(hitTest(e))}
        onMouseLeave={() => setHoveredIdx(-1)}
        onClick={(e) => {
          const outline = outlines[hitTest(e)];
          if (outline) {
            open(outline);
          }
        }}
      >
        <div class={css.scene}>
          <img
            src={isMobile ? fullCrop1 : full}
            alt="base"
            class={cn(css.layer, css.base)}
            ref={baseImgRef}
          />
          {outlines.map((item, i) => {
            const map = alphaMaps[i];
            return (
              <img
                key={i}
                src={item.img}
                alt=""
                class={cn(css.layer, css.outline, {
                  [css.outlineVisible]: i === hoveredIdx,
                  [css.alwaysShow]: item.alwaysShow,
                })}
                style={{
                  transformOrigin: map && `${map.cx}% ${map.cy}%`,
                }}
              />
            );
          })}

          {hovered?.label && hoveredMap && (
            <div
              class={css.label}
              style={{ left: `${hoveredMap.cx}%`, top: `${hoveredMap.cy}%` }}
            >
              {hovered.label}
            </div>
          )}
        </div>
      </div>

      <nav class={css.sectionNav} aria-label="Sections">
        {outlines.map((outline, i) => {
          if (!outline.label) {
            return null;
          }

          const props = {
            class: css.sectionLink,
            onFocus: () => setHoveredIdx(i),
            onBlur: () => setHoveredIdx(-1),
          };

          return outline.url || outline.href ? (
            <a
              key={i}
              href={outline.url ?? outline.href}
              {...(outline.href && { target: '_blank', rel: 'noreferrer' })}
              {...props}
            >
              {outline.label}
            </a>
          ) : (
            <button
              key={i}
              type="button"
              onClick={() => open(outline)}
              {...props}
            >
              {outline.label}
            </button>
          );
        })}
      </nav>

      <div class={css.timerWrapper}>
        Con starts in <Timer />
      </div>

      {showMenu && (
        <nav class={css.actions}>
          {showMerch && (
            <a
              class={cn(css.keybtn, css.primary)}
              href={MERCH_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <span class={css.keyTitle}>Merch</span>
            </a>
          )}
          {VENDORS_FORM_LINK && (
            <a
              class={cn(css.keybtn, css.primary)}
              href={VENDORS_FORM_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <span class={css.keyTitle}>Become a vendor</span>
            </a>
          )}
          {PANELS_FORM_LINK && (
            <a
              class={cn(css.keybtn, css.primary)}
              href={PANELS_FORM_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <span class={css.keyTitle}>Host a panel</span>
            </a>
          )}
          <a
            class={cn(css.keybtn, css.primary)}
            href={VOLUNTEER_FORM_LINK}
            target="_blank"
            rel="noreferrer"
          >
            <span class={css.keyTitle}>Volunteer</span>
          </a>
        </nav>
      )}
      <MobileSheet
        outlines={_outlines.filter((n) => n.label !== 'Cytube')}
        onOpen={open}
        hidden={onPage}
      />

      <a
        href="/"
        class={cn(css.bg, { [css.bgActive]: onPage })}
        tabIndex={-1}
        aria-hidden="true"
      />
      <div
        ref={pagesRef}
        class={cn(css.pages, {
          [css.active]: onPage,
          [css.ready]: ready,
          [css.boardLayout]: board,
        })}
      >
        <div
          ref={pageSheetRef}
          class={cn(css.sheet, { [css.boardSheet]: board })}
        >
          <span class={css.pullGrip} aria-hidden="true" />
          <div class={css.behindPage} />
          <div class={css.behindPage} />
          <main class={cn(css.page, { [css.board]: board })}>
            {Page && <Page key={visit.current.n} />}
          </main>
        </div>
      </div>
    </div>
  );
};
