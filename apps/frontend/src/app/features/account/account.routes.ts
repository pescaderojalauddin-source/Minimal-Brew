import { Routes } from '@angular/router';
import { authGuard } from '@core/auth/auth.guard';

export const ACCOUNT_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./account.component').then((m) => m.AccountComponent),
    title: 'Личный кабинет: Тёплые лапы',
  },
];
