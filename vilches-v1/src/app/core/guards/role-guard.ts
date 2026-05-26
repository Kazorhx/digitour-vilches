import { CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  
  const auth_user = inject(Auth);
  const router = inject(Router);

  const auth_user_type = auth_user.loadUserType();

  if (!auth_user_type)
  {
    router.navigate(['vilches/organizacion']);
    return false;
  }

  const allowedRoles = route.data?.['roles'] as string[];

  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  if (allowedRoles.includes(auth_user_type)) {
    return true;
  }

  if (auth_user_type === 'zone_admin')
  {
    router.navigate(['vilches/admin-zona'], { state: { message: 'No tienes permisos para acceder a ese sitio!' } });
  }
  if (auth_user_type === 'business_admin')
  {
    router.navigate(['vilches/admin-negocio'], { state: { message: 'No tienes permisos para acceder a ese sitio!' } });
  }
  
  // router.navigate(['organizacion']);
  return false;
  // return true;
};
