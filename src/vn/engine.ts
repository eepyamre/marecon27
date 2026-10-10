import type { Choice, Line, Script, Stage } from './types';

export interface Position {
  scene: string;
  index: number;
  stage: Stage;
}

const MAX_JUMPS = 100;

// Lands on the first visible line at or after `index`, following jumps.
// Returns null when the script is over.
const enter = (
  script: Script,
  scene: string,
  index: number,
  stage: Stage,
): Position | null => {
  for (let i = 0; i < MAX_JUMPS; i++) {
    const steps = script[scene];
    if (!steps) {
      console.warn(`[vn] unknown scene "${scene}"`);
      return null;
    }

    const step = steps[index];
    if (!step) {
      return null;
    }

    if ('goto' in step) {
      scene = step.goto;
      index = 0;
      continue;
    }

    return { scene, index, stage: { ...stage, ...step.show } };
  }

  console.warn('[vn] too many jumps, is there a loop without a line?');
  return null;
};

export const start = (script: Script) => enter(script, 'start', 0, {});

export const next = (script: Script, pos: Position) =>
  enter(script, pos.scene, pos.index + 1, pos.stage);

export const choose = (script: Script, pos: Position, choice: Choice) =>
  enter(script, choice.goto, 0, pos.stage);

export const lineAt = (script: Script, pos: Position) =>
  script[pos.scene][pos.index] as Line;
