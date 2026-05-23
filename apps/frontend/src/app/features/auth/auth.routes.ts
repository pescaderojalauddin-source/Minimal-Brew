import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login.component').then((m) => m.LoginComponent),
    title: 'Log in — Minimal Brew',
  },
  {
    path: 'register',
    loadComponent: () => import('./register.component').then((m) => m.RegisterComponent),
    title: 'Sign up — Minimal Brew',
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
