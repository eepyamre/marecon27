import '@/styles.scss';
import { LocationProvider, hydrate, prerender as ssr } from 'preact-iso';

import { MainLayout } from './layouts/MainLayout';
import { FAQ, Schedule } from './pages';

export const routes = {
  ['/faq']: FAQ,
  ['/schedule']: Schedule,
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
