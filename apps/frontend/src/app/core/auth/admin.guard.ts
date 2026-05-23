import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStore } from './auth.store';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const store = inject(AuthStore);
  if (store.isAdmin()) return true;
  return router.createUrlTree(['/']);
};
