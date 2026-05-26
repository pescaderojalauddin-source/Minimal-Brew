import { Routes } from '@angular/router';

export const CATALOG_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./catalog-page.component').then((m) => m.CatalogPageComponent),
    title: 'Подопечные: Тёплые лапы',
  },
];
