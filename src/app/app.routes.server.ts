import { RenderMode, ServerRoute } from '@angular/ssr';
import { CARPETS } from './data/carpets';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'artwork/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return CARPETS.map((carpet) => ({ slug: carpet.slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
