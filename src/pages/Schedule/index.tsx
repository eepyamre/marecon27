import { PANELS_FORM_LINK } from '@/constants';
import cn from 'classnames';
import { useEffect, useState } from 'preact/hooks';

import { Button } from '@/components';

import css from './styles.module.scss';
import { CHANNELS, ScheduleEvent, useSchedule } from './useSchedule';

const formatTime = (date: Date) =>
  date.toLocaleTimeString(undefined, {
    hour12: true,
    hour: '2-digit',
    minute: '2-digit',
  });

const formatDay = (date: Date) =>
  date.toLocaleDateString(undefined, { weekday: 'long' });

export const Schedule = () => {
  const { days, failed } = useSchedule();
  const [dayIdx, setDayIdx] = useState(0);
  const [selected, setSelected] = useState<ScheduleEvent | null>(null);

  const day = days?.[dayIdx];

  useEffect(() => {
    if (!selected) {
      return;
    }
    const close = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest?.(`.${css.event}, .${css.details}`)) {
        setSelected(null);
      }
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [selected]);

  return (
    <div>
      <h1>Schedule</h1>

      {failed && (
        <div class={css.empty}>
          <p>The schedule isn't ready yet, check back later!</p>
          <Button href={PANELS_FORM_LINK} target="_blank">
            Panel Applications
          </Button>
        </div>
      )}
      {!failed && !days && <p>Loading...</p>}
      {days && days.length === 0 && <p>Nothing scheduled yet, stay tuned!</p>}

      {day && (
        <>
          <div class={css.tabs}>
            {days.map((d, i) => (
              <button
                key={i}
                type="button"
                class={cn(css.tab, { [css.activeTab]: i === dayIdx })}
                onClick={() => {
                  setDayIdx(i);
                  setSelected(null);
                }}
              >
                {formatDay(d.slots[0])}
              </button>
            ))}
          </div>

          <div class={css.scroll}>
            <div class={css.grid}>
              <div class={css.corner} />
              {CHANNELS.map((channel, i) => (
                <a
                  key={channel.url}
                  href={channel.url}
                  target="_blank"
                  rel="noreferrer"
                  class={css.channel}
                  style={{ gridColumn: i + 2 }}
                >
                  {channel.name}
                </a>
              ))}

              {day.slots.map((slot, i) => (
                <div key={i} class={css.time} style={{ gridRow: i + 2 }}>
                  {formatTime(slot)}
                </div>
              ))}

              {day.events.map((event) => (
                <button
                  key={event.start.getTime() + event.title}
                  type="button"
                  class={cn(css.event, css[`track${event.col}`], {
                    [css.selected]: event === selected,
                  })}
                  style={{
                    gridRow: `${event.row + 2} / span ${event.rowSpan}`,
                    gridColumn: `${event.col + 2} / span ${event.colSpan}`,
                  }}
                  onClick={() => setSelected(event === selected ? null : event)}
                >
                  {event.title}
                </button>
              ))}
            </div>
          </div>

          {selected ? (
            <div class={css.details}>
              <h3>{selected.title}</h3>
              <div class={css.when}>
                {formatTime(selected.start)} – {formatTime(selected.end)}
              </div>
              {selected.description && <div>{selected.description}</div>}
            </div>
          ) : (
            <p>Click an event for details. Times are in (you)r time zone!</p>
          )}
        </>
      )}
    </div>
  );
};
