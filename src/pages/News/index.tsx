import {
  APPLY_FOR_PANELS,
  APPLY_FOR_VENDORS,
  PANELS_FORM_LINK,
  THREAD_LINK,
  VENDORS_FORM_LINK,
  VOLUNTEER_FORM_LINK,
} from '@/constants';

import { Note, Timer } from '@/components';

import css from './styles.module.scss';

const hasThread = THREAD_LINK !== '#';

export const News = () => (
  <div class={css.board}>
    <h1 class={css.title}>News</h1>

    <div class={css.notes}>
      <Note color="yellow" tilt={-3} className={css.countdown}>
        <h3>Con starts in</h3>
        <div class={css.big}>
          <Timer />
        </div>
      </Note>

      <Note color="pink" tilt={2}>
        <h3>Volunteers wanted!</h3>
        Art, moderation, panels, cytube scripts, anything.{' '}
        <a href={VOLUNTEER_FORM_LINK} target="_blank" rel="noreferrer">
          Sign up here
        </a>
        .
      </Note>

      <Note color="blue" tilt={-2}>
        <h3>Panels</h3>
        {APPLY_FOR_PANELS ? (
          <>
            Applications are open!{' '}
            <a href={PANELS_FORM_LINK} target="_blank" rel="noreferrer">
              Apply here
            </a>
            .
          </>
        ) : (
          'Applications are not open yet.'
        )}
      </Note>

      <Note color="green" tilt={3}>
        <h3>Vendors</h3>
        {APPLY_FOR_VENDORS ? (
          <>
            Applications are open!{' '}
            <a href={VENDORS_FORM_LINK} target="_blank" rel="noreferrer">
              Apply here
            </a>
            .
          </>
        ) : (
          'Applications are not open yet.'
        )}
      </Note>

      {hasThread && (
        <Note color="yellow" tilt={-2}>
          <h3>The thread</h3>
          Everything is planned in the marecon thread.{' '}
          <a href={THREAD_LINK} target="_blank" rel="noreferrer">
            Come say hi
          </a>
          .
        </Note>
      )}

      <Note color="white" tilt={2}>
        <h3>Old files</h3>
        Missed a year? Schedules and recordings are in the{' '}
        <a href="/archive">archive</a>.
      </Note>
    </div>
  </div>
);
