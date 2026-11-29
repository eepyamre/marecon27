import nawni from '@/assets/office/Nawni.webp';
import smiley from '@/assets/office/Smiley.webp';

// Sprites are expected to face left; the engine flips whichever one stands on the left.
export const characters = {
  smiley: { name: 'Smiley', sprite: smiley },
  nawni: { name: 'Nawni', sprite: nawni },
};

export type CharacterId = keyof typeof characters;
