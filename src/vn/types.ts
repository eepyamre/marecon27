import type { CharacterId } from './characters';

export type Side = 'left' | 'right';

export type Stage = Partial<Record<Side, CharacterId | null>>;

export interface Choice {
  text: string;
  goto: string;
}

export interface Line {
  who?: string;
  text: string;
  show?: Stage;
  choices?: Choice[];
}

export interface Jump {
  goto: string;
}

export type Script = Record<string, (Line | Jump)[]>;
