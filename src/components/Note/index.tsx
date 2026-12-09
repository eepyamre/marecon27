import cn from 'classnames';
import { ComponentChildren } from 'preact';

import css from './styles.module.scss';

interface Props {
  children: ComponentChildren;
  color?: 'yellow' | 'pink' | 'blue' | 'green' | 'white';
  // degrees
  tilt?: number;
  pin?: boolean;
  className?: string;
}

// A sticky note, meant to be pinned on the board.
export const Note = ({
  children,
  color = 'yellow',
  tilt = 0,
  pin = true,
  className,
}: Props) => (
  <div
    class={cn(css.note, css[color], { [css.pinned]: pin }, className)}
    style={{ '--tilt': `${tilt}deg` }}
  >
    {children}
  </div>
);
