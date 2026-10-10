import cn from 'classnames';
import { useEffect, useState } from 'preact/hooks';

import { characters } from './characters';
import { Position, choose, lineAt, next, start } from './engine';
import css from './styles.module.scss';
import type { Choice, Script, Side } from './types';

export { scripts } from './scripts';
export type { ScriptId } from './scripts';

const CHARS_PER_SECOND = 45;
const SIDES: Side[] = ['left', 'right'];

// Reveals `text` letter by letter. The reveal restarts whenever `key` changes.
const useTypewriter = (key: string, text: string) => {
  const [state, setState] = useState({ key, count: 0 });
  const count = state.key === key ? state.count : 0;

  useEffect(() => {
    let n = 0;
    setState({ key, count: 0 });

    const timer = setInterval(() => {
      n++;
      setState((s) => ({
        key,
        count: Math.min(text.length, Math.max(n, s.key === key ? s.count : 0)),
      }));
      if (n >= text.length) {
        clearInterval(timer);
      }
    }, 1000 / CHARS_PER_SECOND);

    return () => clearInterval(timer);
  }, [key, text]);

  return {
    count,
    done: count >= text.length,
    finish: () => setState({ key, count: text.length }),
  };
};

interface Props {
  script: Script;
  onExit: () => void;
}

export const VisualNovel = ({ script, onExit }: Props) => {
  const [pos, setPos] = useState<Position | null>(() => start(script));
  const line = pos ? lineAt(script, pos) : null;

  const { count, done, finish } = useTypewriter(
    pos ? `${pos.scene}:${pos.index}` : '',
    line?.text ?? '',
  );

  const go = (target: Position | null) => (target ? setPos(target) : onExit());

  const advance = () => {
    if (!pos || !line) {
      return;
    }
    if (!done) {
      finish();
    } else if (!line.choices) {
      go(next(script, pos));
    }
  };

  const pick = (choice: Choice) => pos && go(choose(script, pos, choice));

  useEffect(() => {
    if (!pos) {
      onExit();
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      } else if (['Enter', ' ', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        advance();
      } else if (done && /^[1-9]$/.test(e.key)) {
        const choice = line?.choices?.[Number(e.key) - 1];
        if (choice) {
          pick(choice);
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!pos || !line) {
    return null;
  }

  const speakerId = line.who && line.who in characters ? line.who : undefined;
  const speakerName = speakerId
    ? characters[speakerId as keyof typeof characters].name
    : line.who;

  return (
    <div class={css.overlay} onClick={advance}>
      <button
        type="button"
        class={css.close}
        aria-label="Close"
        onClick={(e) => {
          e.stopPropagation();
          onExit();
        }}
      >
        ✕
      </button>

      {SIDES.map((side) => {
        const id = pos.stage[side];
        if (!id) {
          return null;
        }

        return (
          <img
            key={`${side}-${id}`}
            src={characters[id].sprite}
            alt={characters[id].name}
            draggable={false}
            class={cn(css.sprite, css[side], {
              [css.dim]: speakerId && speakerId !== id,
            })}
          />
        );
      })}

      <div class={css.box}>
        {speakerName && <div class={css.name}>{speakerName}</div>}

        <div class={cn(css.text, { [css.narration]: !line.who })}>
          {line.text.slice(0, count)}
          <span class={css.unrevealed}>{line.text.slice(count)}</span>
        </div>

        {done && line.choices && (
          <div class={css.choices}>
            {line.choices.map((choice, i) => (
              <button
                key={choice.text}
                type="button"
                class={css.choice}
                onClick={(e) => {
                  e.stopPropagation();
                  pick(choice);
                }}
              >
                <span class={css.num}>{i + 1}</span>
                {choice.text}
              </button>
            ))}
          </div>
        )}

        {done && !line.choices && <span class={css.more}>▼</span>}
      </div>
    </div>
  );
};
