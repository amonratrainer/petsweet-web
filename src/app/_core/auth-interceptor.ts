import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@services/auth-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  if(authService.isAuthenticated) {
    const authorizedReq = req.clone({
      setHeaders : {
        "Content-Type" : 'application/json',
        "Authorization" : `Bearer ${authService.token}`
      }
    });
    return next(authorizedReq);
  }
  return next(req);
};
