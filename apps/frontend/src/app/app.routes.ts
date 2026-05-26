import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@layouts/main-layout/main-layout.component';

const SITE = 'Тёплые лапы';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@features/home/home.component').then((m) => m.HomeComponent),
        title: `${SITE}: приют для домашних животных`,
      },
      {
        path: 'animals',
        loadChildren: () =>
          import('@features/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
      },
      {
        path: 'animals/:slug',
        loadComponent: () =>
          import('@features/product/product.component').then((m) => m.ProductComponent),
      },
      {
        path: 'help',
        loadComponent: () =>
          import('@features/brew-guide/brew-guide.component').then((m) => m.BrewGuideComponent),
        title: `Как помочь: ${SITE}`,
      },
      {
        path: 'stories',
        loadComponent: () =>
          import('@features/origins/origins.component').then((m) => m.OriginsComponent),
        title: `Счастливые истории: ${SITE}`,
      },
      {
        path: 'about',
        loadComponent: () =>
          import('@features/about/about.component').then((m) => m.AboutComponent),
        title: `О приюте: ${SITE}`,
      },
      {
        path: 'author',
        loadComponent: () =>
          import('@features/author/author.component').then((m) => m.AuthorComponent),
        title: `Об авторе: ${SITE}`,
      },
      {
        path: 'donate',
        loadComponent: () =>
          import('@features/checkout/checkout.component').then((m) => m.CheckoutComponent),
        title: `Сделать пожертвование: ${SITE}`,
      },
      {
        path: 'favorites',
        loadComponent: () =>
          import('@features/cart/cart-page.component').then((m) => m.CartPageComponent),
        title: `Избранное: ${SITE}`,
      },
      {
        path: 'account',
        loadChildren: () =>
          import('@features/account/account.routes').then((m) => m.ACCOUNT_ROUTES),
      },
      {
        path: 'auth',
        loadChildren: () => import('@features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
      },
    ],
  },
  {
    path: 'admin',
    loadChildren: () => import('@features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
