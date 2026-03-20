import { Injectable, inject } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { APIResponseBase, AuthLoginRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private api = inject(Api);

  // Para el nombre del administrador logueado....
  private user: any = null;

  setUser(user: any) {
    this.user = user;
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
  // Para el nombre del administrador logueado....

  login(data: AuthLoginRequest): Observable<APIResponseBase>
  {
    return this.api.post<APIResponseBase>('users/authenticated', data);
  }
}
