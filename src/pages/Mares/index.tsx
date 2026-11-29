import cn from 'classnames';

import { Image } from '@/components';

import comfy from '@/assets/office/Comfy.webp';
import nawni from '@/assets/office/Nawni.webp';
import smiley from '@/assets/office/Smiley.webp';

import css from './styles.module.scss';

export const Mares = () => {
  return (
    <div>
      <h1>Mares</h1>
      <div class={css.card}>
        <h2 class={css.question}>Comfy</h2>
        <div>
          <p class={css.text}>
            Delivering directly on her core brand promise, Comfy Cuddles is the
            Earth Pony asset spearheading the comfort maximization initiatives
            at Marecon. Comfy’s primary KPI is achieving 100% attendee
            relaxation. She utilizes a lean, non-verbal communication strategy,
            primarily leveraging strategic nods and directional gestures toward
            beverage stations to maximize efficiency.
          </p>
          <Image src={comfy} class={css.img} />
        </div>
      </div>
      <div class={cn(css.card, css.opposite)}>
        <h2 class={css.question}>Nawni</h2>
        <div>
          <p class={css.text}>
            This Pegasus asset is deeply passionate about [REDACTED]! [REDACTED]
            operates under strict NDA protocols and prioritizes data privacy and
            operational anonymity. To respect her strict OpSec preferences, we
            refer to her internally via the agile moniker 'Nawni'. While her
            communication style often bypasses traditional corporate filters,
            making her an unpredictable disruptor in the space, she remains a
            high-value culture add to our diverse ecosystem!
          </p>
          <Image src={nawni} class={cn(css.img, css.opposite)} />
        </div>
      </div>
      <div class={css.card}>
        <h2 class={css.question}>Smiley</h2>
        <div>
          <p class={css.text}>
            Smiley Face is the definitive paradigm of equine positivity. Smiley
            drives value through out-of-the-box ideation and high-energy team
            building. While she may not leverage deep analytical frameworks or
            high-level strategic bandwidth, she over-indexes in emotional
            intelligence (EQ). Engaging with her is a high-ROI experience; she
            is a proactive culture-builder dedicated to optimizing your daily
            outlook.
          </p>
          <Image src={smiley} class={css.img} />
        </div>
      </div>
    </div>
  );
};
