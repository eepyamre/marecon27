import { VOLUNTEER_FORM_LINK } from '@/constants';

import { Image } from '@/components';

import placeholder from '@/assets/paceholder.webp';

import css from './styles.module.scss';

export const FAQ = () => {
  return (
    <div>
      <h1>FAQ</h1>

      <Image src={placeholder} class={css.img} />

      <h2 class={css.question}>What is marecon?</h2>
      <p class={css.answer}>
        Marecon is an online My Little Pony convention run by and for anons of
        /mlp/. It consists of livestreams and videos hosted in cytube channels
        with a focus on My Little Pony and its community.
      </p>

      <h2 class={css.question}>How is marecon organized?</h2>
      <p class={css.answer}>
        Anyone can contribute to marecon! Marecon relies on the contributions of
        several anonymous helpers that help create art assets, cytube scripts,
        websites, help moderate, etc etc etc. Their efforts are coordinated by
        the head organizer and the anons at marecon HQ.
      </p>

      <h2 class={css.question}>How can I help?</h2>
      <p class={css.answer}>
        We're always on the lookout for people that can help with art,
        moderation, panels, vending, cytube programming, and just about anything
        else you can think about contributing! If you're interested in helping,
        fill out the{' '}
        <a href={VOLUNTEER_FORM_LINK} target="_blank" rel="noreferrer">
          volunteer form
        </a>
        , post in the marecon thread or send an email to{' '}
        <a href="mailto:volunteer@marecon.live">volunteer@marecon.live</a>!
      </p>
    </div>
  );
};
