import { Injectable, inject } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { APIAuthResponseBase, AuthLoginRequest } from '../models/auth.model';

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

  getToken(): string | null
  {
    return localStorage.getItem('token');
  }

  sessionToken(auth_response: APIAuthResponseBase)
  {
    const data_token = auth_response.data;

    localStorage.setItem('token', data_token!.token);
  }

  login(data: AuthLoginRequest): Observable<APIAuthResponseBase>
  {
    return this.api.post<APIAuthResponseBase>('/login-admin', data); // URI FALSA: users/authenticated
  }
}
