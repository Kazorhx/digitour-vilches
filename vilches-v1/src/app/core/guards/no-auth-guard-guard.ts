import { CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';

export const noAuthGuardGuard: CanActivateFn = (route, state) => {
  
  // const auth_user = inject(Auth);
  // const router = inject(Router);

  // const auth_token = auth_user.getToken();
  // const auth_user_type = auth_user.loadUserType();

  // if (auth_token && auth_user_type)
  // {
  //   if (auth_user_type === 'zone_admin')
  //   {
  //     router.navigate(['admin-zona']);
  //   }
  //   else if (auth_user_type === 'business_admin')
  //   {
  //     router.navigate(['admin-negocio']);
  //   }
  //   else
  //   {
  //     router.navigate(['organizacion']);
  //   }
  //   return false;
  // }

  return true;
};
