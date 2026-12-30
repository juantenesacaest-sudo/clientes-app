import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

const API_ORIGIN = 'http://localhost:8180/';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(AuthService).obtenerToken();

  if (!token || !request.url.startsWith(API_ORIGIN)) {
    return next(request);
  }

  return next(
    request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    })
  );
};
