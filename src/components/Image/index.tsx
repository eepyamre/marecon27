import cn from 'classnames';
import { ImgHTMLAttributes } from 'preact';

import paperclip from '@/assets/paperclip.svg';

import css from './Image.module.scss';

export const Image = (props: ImgHTMLAttributes) => {
  return (
    <div class={cn(css.wrapper, props.class)}>
      <img {...props} class={css.img} />
      <img src={paperclip} alt="paperclip" class={css.paperclip} />
    </div>
  );
};
