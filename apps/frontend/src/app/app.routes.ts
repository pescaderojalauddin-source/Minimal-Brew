import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('@features/home/home.component').then((m) => m.HomeComponent),
        title: 'Minimal Brew · Кофе, заваренный медленно',
      },
      {
        path: 'menu',
        loadChildren: () =>
          import('@features/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
      },
      {
        path: 'product/:slug',
        loadComponent: () =>
          import('@features/product/product.component').then((m) => m.ProductComponent),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('@features/cart/cart-page.component').then((m) => m.CartPageComponent),
        title: 'Корзина · Minimal Brew',
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('@features/checkout/checkout.component').then((m) => m.CheckoutComponent),
        title: 'Оформление заказа · Minimal Brew',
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
      {
        path: 'brew-guide',
        loadComponent: () =>
          import('@features/brew-guide/brew-guide.component').then((m) => m.BrewGuideComponent),
        title: 'Гид по завариванию · Minimal Brew',
      },
      {
        path: 'origins',
        loadComponent: () =>
          import('@features/origins/origins.component').then((m) => m.OriginsComponent),
        title: 'Происхождение · Minimal Brew',
      },
      {
        path: 'about',
        loadComponent: () =>
          import('@features/about/about.component').then((m) => m.AboutComponent),
        title: 'О нас · Minimal Brew',
      },
      {
        path: 'author',
        loadComponent: () =>
          import('@features/author/author.component').then((m) => m.AuthorComponent),
        title: 'Об авторе · Minimal Brew',
      },
    ],
  },
  {
    path: 'admin',
    loadChildren: () => import('@features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
