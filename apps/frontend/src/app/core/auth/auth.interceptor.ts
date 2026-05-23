import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Adds `credentials: include` to all same-origin API calls so the browser
 * sends the httpOnly auth cookies.
 *
 * (The actual refresh-on-401 logic lives in error.interceptor.ts so this stays
 * focused on a single responsibility.)
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.clone({ withCredentials: true });
  return next(cloned);
};
