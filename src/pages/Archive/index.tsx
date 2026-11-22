import { ARCHIVE_URL } from '@/constants';
import cn from 'classnames';

import { Button, Image } from '@/components';

import y2024 from '@/assets/archive/2024.webp';
import y2025 from '@/assets/archive/2025.webp';
import y2026 from '@/assets/archive/2026.webp';

import css from './styles.module.scss';

const years = [
  {
    year: 2026,
    title: '2026',
    img: y2026,
    url: ARCHIVE_URL,
    button: 'Open the 2026 site',
    text: 'lorem.',
  },
  {
    year: 2025,
    title: '2025: Marepoint Meltdown',
    img: y2025,
    url: '//2025.marecon.live',
    button: 'Noted!',
    text: 'This was the year of Marepoints, and the glorious, totally-not-rigged war between three factions of autists that followed. A conflict so legendary it ended with half the board getting banned.',
  },
  {
    year: 2024,
    title: '2024: New Beginning',
    img: y2024,
    url: '//2024.marecon.live',
    button: 'The Birth of Marecon',
    text: 'The year the world was formally introduced to The Comfy One, The Smiley One, and The Problem Child. They were supposed to be simple mascots. Instead, they took over. The con itself also being a huge success was just a bonus.',
  },
];

export const Archive = () => (
  <div>
    <h1>Archive</h1>
    <p class={css.intro}>A look back at where we’ve been.</p>

    <div class={css.list}>
      {years.map((item, i) => (
        <section key={item.year} class={css.item}>
          <Image
            src={item.img}
            alt={`Marecon ${item.year}`}
            class={cn(css.photo, { [css.tiltLeft]: i % 2 === 1 })}
          />
          <div class={css.body}>
            <h2>
              <a href={item.url} target="_blank" rel="noreferrer">
                {item.title}
              </a>
            </h2>
            <p class={css.text}>{item.text}</p>
            <Button href={item.url} target="_blank">
              {item.button}
            </Button>
          </div>
        </section>
      ))}
    </div>
  </div>
);
