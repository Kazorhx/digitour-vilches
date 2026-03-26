import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminBusinessResponseBase, ResponseAdminBusiness } from '../responses/responseadminbusiness';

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
  
  deleteUser(id: number): Observable<AdminBusinessResponseBase<null>>
  {
    return this.api.delete<AdminBusinessResponseBase<null>>(`${this.Base_Path}/${id}`);
  }

}
