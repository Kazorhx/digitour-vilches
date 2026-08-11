import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Inject, inject } from '@angular/core';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const Auth_Service = inject(Auth);
  const Router_Logout = inject(Router);
  const token = Auth_Service.getToken();

  if (token)
  {
    // const toke_cloned
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      }
    });

    // return next(toke_cloned);
  }
  
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401)
      {
        Auth_Service.clearUser();
        Auth_Service.clearTourist();
        
        localStorage.clear();

        Router_Logout.navigate([''], { state: { message: 'Tu sesión a EXPIRADO! Por favor vuelve a iniciar sesión' } });
      }

      return throwError(() => error);
    })
  );
};

