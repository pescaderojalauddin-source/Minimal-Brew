import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '@core/services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 0) {
        toast.error('Network error. Please check your connection.');
      } else if (err.status >= 500) {
        toast.error('Something went wrong on our end. Please try again.');
      } else if (err.status === 401) {
        // silent - handled by auth flow / guards
      } else if (err.error?.message && err.status !== 422) {
        const msg = Array.isArray(err.error.message) ? err.error.message[0] : err.error.message;
        toast.error(String(msg));
      }
      return throwError(() => err);
    }),
  );
};
