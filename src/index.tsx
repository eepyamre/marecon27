import '@/styles.scss';
import type { ComponentType } from 'preact';
import { LocationProvider, hydrate, prerender as ssr } from 'preact-iso';

import { MainLayout } from './layouts/MainLayout';
import { Archive, FAQ, Mares, News, Schedule, Vendors } from './pages';

export interface RouteConfig {
  component: ComponentType;
  // `board` swaps the paper sheet for a cork board.
  layout?: 'sheet' | 'board';
}

export const routes: Record<string, RouteConfig> = {
  ['/faq']: { component: FAQ },
  ['/schedule']: { component: Schedule },
  ['/archive']: { component: Archive },
  ['/mares']: { component: Mares },
  ['/vendors']: { component: Vendors },
  ['/news']: { component: News, layout: 'board' },
};

const Root = () => {
  return <MainLayout />;
};

export const App = () => {
  return (
    <LocationProvider>
      <Root />
    </LocationProvider>
  );
};

if (typeof window !== 'undefined') {
  hydrate(<App />, document.getElementById('app'));
}

export async function prerender(data) {
  return await ssr(<App {...data} />);
}
