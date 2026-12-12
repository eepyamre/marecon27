import { MERCH_LINK, VENDORS_FORM_LINK } from '@/constants';
import { useState } from 'preact/hooks';

import { Button } from '@/components';

import css from './styles.module.scss';

const vendors = [
  {
    name: 'marecon merch!',
    description: `Buy the Mare Calendar right NOW! WOW!
    
And support the con!





Go office mares go!
`,
    images: [
      'https://assets.bigcartel.com/product_images/436983141/Screenshot+2026-12-08+230251.png?auto=format&fit=max&w=700',
      'https://assets.bigcartel.com/product_images/427494519/patch.png?auto=format&fit=max&w=400',
    ],
    href: MERCH_LINK,
  },
  {
    name: 'Equestrian Sporting Goods',
    description: `We have scarves, pins, masks, and future we will have jerseys, all very very nice items. Green anonymous guaranteed. 100% genuine original, export quality, fresh stock. I am giving you special price only because I like you bhai.

Please do the needful. Support brahmin own business jati hai
`,
    images: [
      await import('@/assets/vendors/esg/1.jpg').then((n) => n.default),
      await import('@/assets/vendors/esg/2.png').then((n) => n.default),
      await import('@/assets/vendors/esg/3.jpg').then((n) => n.default),
      await import('@/assets/vendors/esg/4.jpg').then((n) => n.default),
    ],
    href: 'https://www.equestriasportings.com/',
  },
];
const ImageSlider = ({ images, alt }: { images: string[]; alt: string }) => {
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  const prev = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const next = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((i) => (i + 1) % images.length);
  };

  const goTo = (e: MouseEvent, i: number) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex(i);
  };

  return (
    <div class={css.slider}>
      <div class={css.sliderViewport}>
        <div
          class={css.sliderTrack}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <div class={css.slide} key={i}>
              <img class={css.img} src={img} alt={`${alt} ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 && (
        <div class={css.controls}>
          <button
            type="button"
            class={css.arrow}
            onClick={prev}
            aria-label="Previous image"
          >
            ‹
          </button>

          <div class={css.dots}>
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                class={`${css.dot} ${i === index ? css.active : ''}`}
                onClick={(e) => goTo(e, i)}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            class={css.arrow}
            onClick={next}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
};

export const Vendors = () => {
  return (
    <div class={css.wrapper}>
      <h1>Vendors</h1>
      {vendors.map((item) => (
        <a class={css.card} href={item.href} key={item.href}>
          <div class={css.textBlock}>
            <h3>{item.name}</h3>
            <p class={css.description}>{item.description}</p>
          </div>
          <ImageSlider images={item.images} alt={item.name} />
        </a>
      ))}
      <Button target="_blank" href={VENDORS_FORM_LINK} className={css.btn}>
        Become a vendor
      </Button>
    </div>
  );
};
