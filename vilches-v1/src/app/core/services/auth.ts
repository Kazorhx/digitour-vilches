import { Injectable, inject } from '@angular/core';
import { Api } from './api';
import { Observable } from 'rxjs';
import { APIResponseBase, AuthLoginRequest } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private api = inject(Api);

  login(data: AuthLoginRequest): Observable<APIResponseBase>
  {
    return this.api.post<APIResponseBase>('users/authenticated', data);
  }
}
