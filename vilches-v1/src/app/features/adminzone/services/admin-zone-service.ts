import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminZone, Rows } from '../models/adminzone';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponseAdminBusiness, ResponseRows } from '../responses/responseadminbusiness';
import { map } from 'rxjs/operators';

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

  createUser(user_business: Rows): Observable<ResponsesBase<null>>
  {
    const request_create_user_business = AdminZoneMappers.FromModelToRequestsCreateAdminBusiness(user_business);

    return this.api.post<ResponsesBase<null>>(`${this.Create_Path}`, request_create_user_business);
  }
  
  updateUser(id: number, user: Partial<Rows>): Observable<ResponsesBase<Rows>>
  {
    const request_perfil_admin = AdminZoneMappers.FromModelToRequestPerfilAdmin(user);

    return this.api.patch<ResponsesBase<ResponseRows>>(`${this.Base_Path}/${id}`, request_perfil_admin)
    .pipe(
      map(response_peril_admin => ({
          ...response_peril_admin, data: AdminZoneMappers.FromResponseToModelDetails(response_peril_admin.data)
        })
      )
    );
  }
  
  deleteUser(id: number): Observable<ResponsesBase<null>>
  {
    return this.api.delete<ResponsesBase<null>>(`${this.Base_Path}/${id}`);
  }

}
