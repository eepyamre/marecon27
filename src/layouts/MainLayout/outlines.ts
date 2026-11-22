import type { ScriptId } from '@/vn';

import calendar from '@/assets/office/calendar.png';
import desktopPicture from '@/assets/office/desktop-picture.png';
import filingCabinet from '@/assets/office/filing-cabinet.png';
import paperwork from '@/assets/office/paperwork.png';
import pinboard from '@/assets/office/pinboard.png';

export interface Outline {
  img: string;
  label?: string;
  url?: string;
  href?: string;
  vn?: ScriptId;
}

export const outlines: Outline[] = [
  { img: desktopPicture, label: 'Say hi', vn: 'intro' },
  { img: filingCabinet, label: 'Archive', url: '/archive' },
  // { img: pcTower },  (import from '@/assets/office/pc-tower.png')
  // { img: pc },       (import from '@/assets/office/pc.png')
  { img: pinboard, label: 'News', url: '/news' },
  // { img: trashcan }, (import from '@/assets/office/trashcan.png')
  { img: calendar, label: 'Schedule', url: '/schedule' },
  { img: paperwork, label: 'FAQ', url: '/faq' },
];
