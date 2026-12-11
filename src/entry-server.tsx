/** Used only at build time (scripts/prerender.mjs) to turn each public page into real HTML. */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, preloadRoute } from './App';

export { PAGE_SEO } from '@/lib/seo';
export { SERVICE_PAGES, servicePagePath } from '@/lib/servicePages';
export { SITE_CONFIG } from '@/lib/siteConfig';

export async function render(path: string) {
  await preloadRoute(path);
  return renderToString(
    <StaticRouter location={path}>
      <AppShell />
    </StaticRouter>,
  );
}
