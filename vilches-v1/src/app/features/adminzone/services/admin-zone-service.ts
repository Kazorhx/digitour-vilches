import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminZone, Rows } from '../models/adminzone';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponseAdminBusiness, ResponseRows } from '../responses/responseadminbusiness';
import { RequestAdminZone } from '../requests/requestadminzone';
import { map } from 'rxjs/operators';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneService {
  
  private api = inject(Api);

  private Base_Path = '/users';
  private Create_Path = '/business-admin/register-link';
  
  getUsers(): Observable<ResponsesBase<AdminZone>>
  {
    return this.api.get<ResponsesBase<ResponseAdminBusiness>>(this.Base_Path)
    .pipe(
      map(get_users => ({
        ...get_users, data: AdminZoneMappers.FromResponseToModel(get_users.data)
        })
      )
    );
  }

  getUsersById(id: number): Observable<ResponsesBase<Rows>>
  {
    return this.api.get<ResponsesBase<ResponseRows>>(`${this.Base_Path}/${id}`)
    .pipe(
      map(get_admin_business => ({
          ...get_admin_business, data: AdminZoneMappers.FromResponseToModelDetails(get_admin_business.data)
        })
      )
    );
  }

  createUser(user: RequestAdminZone)
  {
    return this.api.post<ResponsesBase<ResponseAdminBusiness>>(this.Create_Path, user);
  }
  
  updateUser(id: number, user: Partial<RequestAdminZone>)
  {
    return this.api.patch<ResponsesBase<ResponseAdminBusiness>>(`${this.Base_Path}/${id}`, user);
  }
  
  deleteUser(id: number): Observable<ResponsesBase<null>>
  {
    return this.api.delete<ResponsesBase<null>>(`${this.Base_Path}/${id}`);
  }

}
