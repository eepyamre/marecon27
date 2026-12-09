import { MERCH_LINK, VENDORS_FORM_LINK } from '@/constants';

import { Button } from '@/components';

import css from './styles.module.scss';

export const Vendors = () => {
  return (
    <div class={css.wrapper}>
      <h1>Vendors</h1>
      <a class={css.card} href={MERCH_LINK}>
        <div class={css.textBlock}>
          <h3>marecon merch!</h3>
          <p class={css.description}>
            BUY! BUY! BUY!
            <br />
            And support the con!
          </p>
        </div>
        <img
          class={css.img}
          src="https://assets.bigcartel.com/product_images/427494519/patch.png?auto=format&fit=max&w=400"
        />
      </a>
      <Button target="_blank" href={VENDORS_FORM_LINK} className={css.btn}>
        Become a vendor
      </Button>
    </div>
  );
};
