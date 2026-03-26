import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminBusinessResponseBase, ResponseAdminBusiness } from '../responses/responseadminbusiness';
import { RequestAdminZone } from '../requests/requestadminzone';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneService {
  
  private api = inject(Api);

  private Base_Path = 'users';
  
  getUsers(): Observable<AdminBusinessResponseBase<ResponseAdminBusiness[]>>
  {
    return this.api.get<AdminBusinessResponseBase<ResponseAdminBusiness[]>>(this.Base_Path);
  }

  getUsersById(id: number): Observable<AdminBusinessResponseBase<ResponseAdminBusiness>>
  {
    return this.api.get<AdminBusinessResponseBase<ResponseAdminBusiness>>(`${this.Base_Path}/${id}`);
  }

  createUser(user: RequestAdminZone)
  {
    return this.api.post<AdminBusinessResponseBase<ResponseAdminBusiness>>(this.Base_Path, user);
  }
  
  updateUser(id: number, user: Partial<RequestAdminZone>)
  {
    return this.api.put<AdminBusinessResponseBase<ResponseAdminBusiness>>(`${this.Base_Path}/${id}`, user);
  }
  
  deleteUser(id: number): Observable<AdminBusinessResponseBase<null>>
  {
    return this.api.delete<AdminBusinessResponseBase<null>>(`${this.Base_Path}/${id}`);
  }

}
