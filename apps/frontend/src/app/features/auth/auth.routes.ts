import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login.component').then((m) => m.LoginComponent),
    title: 'Войти: Тёплые лапы',
  },
  {
    path: 'register',
    loadComponent: () => import('./register.component').then((m) => m.RegisterComponent),
    title: 'Регистрация: Тёплые лапы',
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
