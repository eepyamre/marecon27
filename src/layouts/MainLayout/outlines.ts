import {
  MERCH_LINK,
  PANELS_FORM_LINK,
  THREAD_LINK,
  VENDORS_FORM_LINK,
  VOLUNTEER_FORM_LINK,
} from '@/constants';
import type { ScriptId } from '@/vn';

import calendar from '@/assets/office/calendar.webp';
import desktopPictureMobile from '@/assets/office/desktop-picture-mobile.webp';
import desktopPicture from '@/assets/office/desktop-picture.webp';
import filingCabinet from '@/assets/office/filing-cabinet.webp';
import merch from '@/assets/office/merch.webp';
import panels from '@/assets/office/panels.webp';
import paperwork from '@/assets/office/paperwork.webp';
import pcLeftMobile from '@/assets/office/pcLeft-mobile.webp';
import pcLeft from '@/assets/office/pcLeft.webp';
import pcRightMobile from '@/assets/office/pcRight-mobile.webp';
import pcRight from '@/assets/office/pcRight.webp';
import pinboard from '@/assets/office/pinboard.webp';
import staff from '@/assets/office/staff.webp';
import vendorsApps from '@/assets/office/vendors.webp';

export interface Outline {
  img: string;
  label?: string;
  url?: string;
  href?: string;
  vn?: ScriptId;
  alwaysShow?: boolean;
}

export const outlines: Outline[] = [
  { img: calendar, label: 'Schedule', url: '/schedule' },
  // { img: pcTower },  (import from '@/assets/office/pc-tower.webp')
  { img: pinboard, label: 'News', url: '/news' },
  // { img: trashcan }, (import from '@/assets/office/trashcan.webp')
  { img: paperwork, label: 'FAQ', url: '/faq' },
  { img: desktopPicture, label: 'Mares', url: '/mares' },
  { img: filingCabinet, label: 'Archive', url: '/archive' },
  { img: pcLeft, label: 'Cytube', href: 'https://cytu.be/r/marecon' },
  { img: pcRight, label: 'Thread', href: THREAD_LINK },
  {
    img: merch,
    label: 'Merch And Vendors',
    url: '/vendors',
    alwaysShow: true,
  },
  {
    img: staff,
    label: 'Volunteer',
    href: VOLUNTEER_FORM_LINK,
    alwaysShow: true,
  },
  {
    img: vendorsApps,
    label: 'Become a Vendor',
    href: VENDORS_FORM_LINK,
    alwaysShow: true,
  },
  {
    img: panels,
    label: 'Host a panel',
    href: PANELS_FORM_LINK,
    alwaysShow: true,
  },
];

export const outlinesMobile: Outline[] = [
  { img: desktopPictureMobile, label: 'Mares', url: '/mares' },
  { img: pcLeftMobile, label: 'Cytube', href: 'https://cytu.be/r/marecon' },
  { img: pcRightMobile, label: 'Thread', href: THREAD_LINK },
];
