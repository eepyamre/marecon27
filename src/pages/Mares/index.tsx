import cn from 'classnames';

import { Image } from '@/components';

import comfysmall from '@/assets/comfy.webp';
import ilovethem from '@/assets/iolovethem.webp';
import n from '@/assets/n.webp';
import comfy from '@/assets/office/Comfy.webp';
import nawni from '@/assets/office/Nawni.webp';
import smiley from '@/assets/office/Smiley.webp';

import css from './styles.module.scss';

export const Mares = () => {
  return (
    <div>
      <h1>Mares</h1>
      <div class={css.card}>
        <h2 class={css.question}>Comfy Cuddles</h2>
        <div>
          <p class={css.text}>
            Comfy Cuddles is the Earth Pony asset spearheading the comfort
            maximization initiatives at Marecon. Comfy's primary KPI is
            achieving 100% attendee relaxation. She utilizes a lean, non-verbal
            communication strategy, primarily leveraging strategic nods and
            directional gestures toward beverage stations to maximize
            efficiency.
            <img src={comfysmall} class={css.iloverthem} />{' '}
          </p>
          <Image src={comfy} class={css.img} />
        </div>
      </div>
      <div class={css.card}>
        <h2 class={css.question}>Smiley</h2>
        <div>
          <p class={css.text}>
            Smiley is the definitive paradigm of equine positivity. While she
            may not leverage deep analytical frameworks or high-level strategic
            bandwidth, she's still the best! I love her!
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />{' '}
            <img src={ilovethem} class={css.iloverthem} />
            (she's also has a huge butt)
          </p>
          <Image src={smiley} class={css.img} />
        </div>
      </div>
      <div class={cn(css.card, css.opposite)}>
        <h2 class={css.question}>
          {' '}
          <img src={n} class={css.n} />
          awni
        </h2>
        <div>
          <p class={css.text}>
            This Pegasus asset is deeply passionate about ████████! ████████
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
    </div>
  );
};
