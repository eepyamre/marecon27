import cn from 'classnames';
import { ComponentChildren } from 'preact';

import css from './styles.module.scss';

interface Props {
  href: string;
  children: ComponentChildren;
  className?: string;
  target?: string;
}

export const Button = ({ href, children, className, target }: Props) => (
  <a
    href={href}
    target={target}
    rel={target === '_blank' ? 'noreferrer' : undefined}
    class={cn(css.button, className)}
  >
    {children}
  </a>
);
