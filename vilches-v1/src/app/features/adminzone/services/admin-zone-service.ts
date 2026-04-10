import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import {ResponseAdminBusiness } from '../responses/responseadminbusiness';
import { RequestAdminZone } from '../requests/requestadminzone';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneService {
  
  private api = inject(Api);

  private Base_Path = 'users';
  
  getUsers(): Observable<ResponsesBase<ResponseAdminBusiness[]>>
  {
    return this.api.get<ResponsesBase<ResponseAdminBusiness[]>>(this.Base_Path);
  }

  getUsersById(id: number): Observable<ResponsesBase<ResponseAdminBusiness>>
  {
    return this.api.get<ResponsesBase<ResponseAdminBusiness>>(`${this.Base_Path}/${id}`);
  }

  createUser(user: RequestAdminZone)
  {
    return this.api.post<ResponsesBase<ResponseAdminBusiness>>(this.Base_Path, user);
  }
  
  updateUser(id: number, user: Partial<RequestAdminZone>)
  {
    return this.api.put<ResponsesBase<ResponseAdminBusiness>>(`${this.Base_Path}/${id}`, user);
  }
  
  deleteUser(id: number): Observable<ResponsesBase<null>>
  {
    return this.api.delete<ResponsesBase<null>>(`${this.Base_Path}/${id}`);
  }

}
