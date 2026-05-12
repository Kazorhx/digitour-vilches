import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminZone, Rows } from '../models/adminzone';
import { UserDataAutenticated } from '../../../core/models/auth.model';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponseAdminBusiness, ResponseRows, ResponsesRegisterAdminBusiness } from '../responses/responseadminbusiness';
import { ResponseUserAutenticated } from '../../../core/responses/auth-responses';
import { RequestsRegisterAdminBusiness } from '../requests/requests-admin-business';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneService {
  
  private api = inject(Api);

  private Base_Path = '/users';
  private Create_Path = '/business-admin';
  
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

    return this.api.post<ResponsesBase<null>>(`${this.Create_Path}/register-link`, request_create_user_business);
  }
  
  RegisterAdminBusiness(request_admin_business: RequestsRegisterAdminBusiness): Observable<ResponsesBase<ResponsesRegisterAdminBusiness>>
  {
    return this.api.post<ResponsesBase<ResponsesRegisterAdminBusiness>>(`${this.Create_Path}/register-complete`, request_admin_business);
  }
  
  updateUser(id: number, user: Partial<UserDataAutenticated>): Observable<ResponsesBase<UserDataAutenticated>>
  {
    const request_perfil_admin = AdminZoneMappers.FromModelToRequestPerfilAdmin(user);

    return this.api.patch<ResponsesBase<ResponseUserAutenticated>>(`${this.Base_Path}/${id}`, request_perfil_admin)
    .pipe(
      map(response_peril_admin => ({
          ...response_peril_admin, data: AdminZoneMappers.FromResponseToModelPerfilAdmin(response_peril_admin.data)
        })
      )
    );
  }
  
  deleteUser(id: number): Observable<ResponsesBase<null>>
  {
    return this.api.delete<ResponsesBase<null>>(`${this.Base_Path}/${id}`);
  }

}
