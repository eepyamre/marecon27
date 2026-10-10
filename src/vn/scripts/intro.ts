import type { Script } from '../types';

export const intro: Script = {
  start: [
    {
      text: 'You sit down at the old office computer. The screen flickers on.',
    },
    {
      who: 'smiley',
      show: { left: 'smiley' },
      text: 'Oh! A visitor! Welcome to the marecon office!',
    },
    {
      who: 'smiley',
      text: 'Sorry about the mess. Everypony is very busy preparing for 2027.',
    },
    {
      who: 'smiley',
      text: 'Anyway... what brings you here?',
      choices: [
        { text: 'Just looking around.', goto: 'looking' },
        { text: 'I want to help out!', goto: 'help' },
        { text: 'Who is the grumpy one over there?', goto: 'nawni' },
        { text: 'Nothing, bye!', goto: 'bye' },
      ],
    },
  ],

  looking: [
    {
      who: 'smiley',
      text: 'Take your time! The calendar and the paperwork are worth a look.',
    },
    { goto: 'wrap' },
  ],

  help: [
    {
      who: 'smiley',
      text: 'Wonderful! Every pony counts. Check the volunteer button at the bottom of the screen.',
    },
    { goto: 'wrap' },
  ],

  nawni: [
    { who: 'smiley', text: 'Oh, that would be Nawni. Nawni! Say hi!' },
    { who: 'nawni', show: { right: 'nawni' }, text: '...' },
    { who: 'nawni', text: 'I am working.' },
    { who: 'smiley', text: 'She likes you, really.' },
    { who: 'nawni', text: 'I do not.' },
    { goto: 'wrap' },
  ],

  bye: [{ who: 'smiley', text: 'Aw, okay. Come back soon!' }],

  wrap: [{ who: 'smiley', text: 'See you at the con!' }],
};
