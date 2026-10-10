import { useEffect, useState } from 'preact/hooks';

export const CHANNELS = [
  { name: 'Cytube 1', url: 'https://cytu.be/r/marecon' },
  { name: 'Cytube 2', url: 'https://cytu.be/r/marecon2-comfys-cottage' },
  { name: 'Cytube 3', url: 'https://cytu.be/r/marecon3-smileys-studio' },
];

const SLOT_MS = 15 * 60 * 1000;

interface RawEvent {
  title: string;
  description: string;
  duration: number;
  ch: string[];
  unixtime: number;
}

export interface ScheduleEvent {
  title: string;
  description: string;
  start: Date;
  end: Date;
  // 0-based grid position, in 15 minute slots / channels
  row: number;
  rowSpan: number;
  col: number;
  colSpan: number;
}

export interface ScheduleDay {
  slots: Date[];
  events: ScheduleEvent[];
}

const parseDay = (raw: RawEvent[]): ScheduleDay => {
  const dayStart = Math.min(...raw.map((e) => e.unixtime));
  const dayEnd = Math.max(...raw.map((e) => e.unixtime + e.duration * 60000));

  const slots = Array.from(
    { length: Math.ceil((dayEnd - dayStart) / SLOT_MS) },
    (_, i) => new Date(dayStart + i * SLOT_MS),
  );

  const events = raw.flatMap((e): ScheduleEvent[] => {
    const cols = e.ch
      .map((url) => CHANNELS.findIndex((c) => c.url === url))
      .filter((i) => i >= 0);

    if (cols.length === 0) {
      return [];
    }

    return [
      {
        title: e.title,
        description: e.description,
        start: new Date(e.unixtime),
        end: new Date(e.unixtime + e.duration * 60000),
        row: Math.round((e.unixtime - dayStart) / SLOT_MS),
        rowSpan: Math.max(1, Math.round(e.duration / 15)),
        col: Math.min(...cols),
        colSpan: Math.max(...cols) - Math.min(...cols) + 1,
      },
    ];
  });

  return { slots, events };
};

export const useSchedule = () => {
  const [days, setDays] = useState<ScheduleDay[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch('/schedule.json')
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((result: RawEvent[][]) => {
        if (!cancelled) {
          setDays(result.filter((d) => d.length > 0).map(parseDay));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { days, failed };
};
