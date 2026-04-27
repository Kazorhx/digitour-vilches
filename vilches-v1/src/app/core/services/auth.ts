import { Injectable, inject } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { APIAuthResponseBase, AuthLoginRequest, APIAuthTouristResponseBase } from '../models/auth.model';
import { Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private api = inject(Api);

  // Para el nombre del administrador logueado....
  private tourist = signal<any>(this.loadTourist());

  loadTourist()
  {
    const tourist = localStorage.getItem('tourist');
    return tourist ? JSON.parse(tourist) : null;
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
  // Para el nombre del turista logueado....

  getTourist() 
  {
    return this.tourist;
  }
  
  setTourist(tourist: any)
  {
    localStorage.setItem('tourist', JSON.stringify(tourist));
    this.tourist.set(tourist);
  }

  clearTourist() {
    localStorage.removeItem('tourist');
    this.tourist.set(null);
  }

  getToken(): string | null
  {
    return localStorage.getItem('token');
  }

  sessionToken(auth_response: APIAuthResponseBase)
  {
    const data_token = auth_response.data;

    localStorage.setItem('token', data_token!.token);
  }

  sessionTokenTourist(auth_response: APIAuthTouristResponseBase)
  {
    const data_token_tourist = auth_response.data;

    localStorage.setItem('token', data_token_tourist!.token);
  }

  loginAdmin(data: AuthLoginRequest): Observable<APIAuthResponseBase>
  {
    return this.api.post<APIAuthResponseBase>('/login-admin', data); // URI FALSA: users/authenticated
  }

  loginTourists(data: AuthLoginRequest): Observable<APIAuthTouristResponseBase>
  {
    return this.api.post<APIAuthTouristResponseBase>('/login-tourist', data); // URI FALSA: users/authenticated
  }
}
