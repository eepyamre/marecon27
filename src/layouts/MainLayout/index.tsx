import { ARCHIVE_URL, VOLUNTEER_FORM_LINK } from '@/constants';
import { routes } from '@/index';
import { ScriptId, VisualNovel, scripts } from '@/vn';
import cn from 'classnames';
import { Route, Router, useLocation } from 'preact-iso';
import { useEffect, useRef, useState } from 'preact/hooks';

import calendar from '@/assets/office/calendar.png';
import desktopPicture from '@/assets/office/desktop-picture.png';
import filingCabinet from '@/assets/office/filing-cabinet.png';
import full from '@/assets/office/full.png';
import paperwork from '@/assets/office/paperwork.png';
import pcTower from '@/assets/office/pc-tower.png';
import pc from '@/assets/office/pc.png';
import pinboard from '@/assets/office/pinboard.png';
import trashcan from '@/assets/office/trashcan.png';

import css from './styles.module.scss';

interface Outline {
  img: string;
  url?: string;
  vn?: ScriptId;
}

const outlines: Outline[] = [
  { img: desktopPicture, vn: 'intro' },
  { img: filingCabinet, url: '/' },
  { img: pcTower, url: '/' },
  { img: pc, url: '/' },
  { img: pinboard, url: '/' },
  { img: trashcan, url: '/' },
  { img: calendar, url: '/schedule' },
  { img: paperwork, url: '/faq' },
];

const ALPHA_THRESHOLD = 16;
// Hit-testing doesn't need full resolution, so use a downscaled alpha map.
const MAP_WIDTH = 256;

interface AlphaMap {
  data: Uint8Array;
  w: number;
  h: number;
  origin: string;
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

      resolve({ data, w, h, origin: `${cx}% ${cy}%` });
    };

    img.onerror = () => resolve(null);
    img.src = src;
  });

export const Timer = () => {
  const target = 1803027600;

  const now = Math.floor(Date.now() / 1000);
  const secondsLeft = Math.max(target - now, 0);
  const daysLeft = Math.floor(secondsLeft / 86400);

  return <>{daysLeft} days</>;
};

export const MainLayout = () => {
  const baseImgRef = useRef<HTMLImageElement>(null);

  const [alphaMaps, setAlphaMaps] = useState<(AlphaMap | null)[]>([]);
  const [onPage, setOnPage] = useState(location.pathname !== '/');
  const [ready, setReady] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [activeVn, setActiveVn] = useState<ScriptId | null>(null);

  const { route } = useLocation();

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

  return (
    <div
      class={css.stage}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          route('/');
        }
      }}
    >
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
          if (outline?.vn) {
            setHoveredIdx(-1);
            setActiveVn(outline.vn);
          } else if (outline?.url) {
            route(outline.url);
          }
        }}
      >
        <div class={css.scene}>
          <img src={full} alt="base" class={css.layer} ref={baseImgRef} />
          {outlines.map((item, i) => (
            <img
              key={i}
              src={item.img}
              alt=""
              class={cn(css.layer, css.outline, {
                [css.outlineVisible]: i === hoveredIdx,
              })}
              style={{ transformOrigin: alphaMaps[i]?.origin }}
            />
          ))}
        </div>
      </div>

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
      <div class={cn(css.pages, { [css.active]: onPage, [css.ready]: ready })}>
        <div class={css.sheet}>
          <div class={css.behindPage} />
          <div class={css.behindPage} />
          <main class={css.page}>
            <Router
              onRouteChange={(url) => {
                setOnPage(url !== '/');
              }}
            >
              {Object.entries(routes).map(([key, value]) => (
                <Route key={key} path={key} component={value} />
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
