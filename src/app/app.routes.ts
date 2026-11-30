import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/gallery-home').then((m) => m.GalleryHome),
    title: 'گالری MAH | نمایشگاه دیجیتال فرش دستباف ایران',
  },
  {
    path: 'artwork/:slug',
    loadComponent: () => import('./pages/artwork-detail').then((m) => m.ArtworkDetail),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
