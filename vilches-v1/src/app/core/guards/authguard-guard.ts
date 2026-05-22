import { CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';

export const authguardGuard: CanActivateFn = (route, state) => {

  const auth_user = inject(Auth);
  const router = inject(Router);

  const auth_token = auth_user.getToken();

  if (auth_token)
  {
    return true;
  }

  router.navigate(['vilches/organizacion']);

  return false;

};