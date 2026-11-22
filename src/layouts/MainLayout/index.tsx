import { ARCHIVE_URL, VOLUNTEER_FORM_LINK } from '@/constants';
import { routes } from '@/index';
import { ScriptId, VisualNovel, scripts } from '@/vn';
import cn from 'classnames';
import { log } from 'console';
import { Route, Router, useLocation } from 'preact-iso';
import { useEffect, useRef, useState } from 'preact/hooks';

import { Timer } from '@/components';

import calendar from '@/assets/office/calendar.png';
import desktopPicture from '@/assets/office/desktop-picture.png';
import filingCabinet from '@/assets/office/filing-cabinet.png';
import fullCrop from '@/assets/office/full-crop.png';
import full from '@/assets/office/full.png';
import paperwork from '@/assets/office/paperwork.png';
import pcTower from '@/assets/office/pc-tower.png';
import pc from '@/assets/office/pc.png';
import pinboard from '@/assets/office/pinboard.png';
import trashcan from '@/assets/office/trashcan.png';

import css from './styles.module.scss';

// An object in the scene. Give it a `label` and one destination: a page
// (`url`), an external link (`href`) or a visual novel (`vn`). Without a
// destination it only highlights.
interface Outline {
  img: string;
  label?: string;
  url?: string;
  href?: string;
  vn?: ScriptId;
}

const outlines: Outline[] = [
  { img: desktopPicture, label: 'Say hi', vn: 'intro' },
  { img: filingCabinet, label: 'Archive', url: '/archive' },
  // { img: pcTower },
  // { img: pc },
  { img: pinboard, label: 'News', url: '/news' },
  // { img: trashcan },
  { img: calendar, label: 'Schedule', url: '/schedule' },
  { img: paperwork, label: 'FAQ', url: '/faq' },
];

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

  const [alphaMaps, setAlphaMaps] = useState<(AlphaMap | null)[]>([]);
  const [onPage, setOnPage] = useState(location.pathname !== '/');
  const [ready, setReady] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [activeVn, setActiveVn] = useState<ScriptId | null>(null);
  const [board, setBoard] = useState(
    routes[location.pathname]?.layout === 'board',
  );

  const { route } = useLocation();

  const open = (outline: Outline) => {
    setHoveredIdx(-1);

    if (outline.vn) {
      setActiveVn(outline.vn);
    } else if (outline.url) {
      route(outline.url);
    } else if (outline.href) {
      window.open(outline.href, '_blank', 'noopener');
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => setReady(true), 250);
    return () => clearTimeout(timeout);
  }, []);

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
  }, []);

  const hovered = outlines[hoveredIdx];
  const hoveredMap = alphaMaps[hoveredIdx];

  // Index of the topmost outline with a visible pixel under the cursor, or -1.
  const hitTest = (e: MouseEvent) => {
    const base = baseImgRef.current;
    if (!base) {
      return -1;
    }

    // The scene is sized to the image's own box, so this is plain 0..1 UV.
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
            src={full}
            alt="base"
            class={cn(css.layer, css.base)}
            ref={baseImgRef}
          />
          <img
            src={fullCrop}
            alt="baseCrop"
            class={cn(css.layer, css.base, css.baseMobile)}
            // ref={baseImgRef}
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

      <nav class={css.actions}>
        <a class={css.keybtn} href={ARCHIVE_URL}>
          <span class={css.keyTitle}>ARCHIVE</span>
          <span class={css.keySub}>Check it out ↗</span>
        </a>
        {VOLUNTEER_FORM_LINK && (
          <a
            class={cn(css.keybtn, css.primary)}
            href={VOLUNTEER_FORM_LINK}
            target="_blank"
            rel="noreferrer"
          >
            <span class={css.keyTitle}>VOLUNTEER</span>
            <span class={css.keySub}>please?</span>
          </a>
        )}
      </nav>
      {onPage && <a href={'/'} class={css.bg} />}
      <div
        class={cn(css.pages, {
          [css.active]: onPage,
          [css.ready]: ready,
          [css.board]: board,
        })}
      >
        <div class={cn(css.sheet, { [css.boardSheet]: board })}>
          <div class={css.behindPage} />
          <div class={css.behindPage} />
          <main class={cn(css.page, { [css.board]: board })}>
            <Router
              onRouteChange={(url) => {
                setOnPage(url !== '/');
                // keep the old look while the page slides away on '/'
                if (routes[url]) {
                  setBoard(routes[url].layout === 'board');
                }
              }}
            >
              {Object.entries(routes).map(([key, { component }]) => (
                <Route key={key} path={key} component={component} />
              ))}
            </Router>
          </main>
        </div>
      </div>

      {activeVn && (
        <VisualNovel
          script={scripts[activeVn]}
          onExit={() => setActiveVn(null)}
        />
      )}
    </div>
  );
};
