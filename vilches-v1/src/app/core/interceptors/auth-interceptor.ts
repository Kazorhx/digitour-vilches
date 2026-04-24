import { HttpInterceptorFn } from '@angular/common/http';
import { Inject, inject } from '@angular/core';
import { Auth } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const Auth_Service = inject(Auth);
  const token = Auth_Service.getToken();

  if (token)
  {
    const toke_cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(toke_cloned);
  }
  
  return next(req);
};

