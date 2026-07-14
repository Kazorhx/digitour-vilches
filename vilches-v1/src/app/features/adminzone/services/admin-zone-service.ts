import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { AdminZone, Rows, RowsDetails, Statuses } from '../models/adminzone';
import { UserDataAutenticated } from '../../../core/models/auth.model';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponseAdminBusiness, ResponseRows, ResponsesRegisterAdminBusiness, ResponseRowsDetails, ResponsesStatuses } from '../responses/responseadminbusiness';
import { ResponseUserAutenticated } from '../../../core/responses/auth-responses';
import { RequestsRegisterAdminBusiness } from '../requests/requests-admin-business';
import { RequestAdminZone } from '../requests/requestadminzone';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AdminZoneService {
  
  private api = inject(Api);

  private Base_Path = '/users';
  private Create_Path = '/business-admin';
  private Base_Path_Business = '/business-admins';
  private Base_Path_Statuses = '/statuses';
  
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

  getUsersById(id: number): Observable<ResponsesBase<RowsDetails>>
  {
    return this.api.get<ResponsesBase<ResponseRowsDetails>>(`${this.Base_Path_Business}/${id}`)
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

  UpdateAdminBusiness(id: number, model_update_admin_business: RowsDetails): Observable<ResponsesBase<RowsDetails>>
  {
    const request_update_admin_business = AdminZoneMappers.FromModelToRequestEditAdminBusiness(model_update_admin_business);

    return this.api.patch<ResponsesBase<ResponseRowsDetails>>(`${this.Base_Path_Business}/${id}`, request_update_admin_business)
    .pipe(
      map(response_edit_admin_business => ({
          ...response_edit_admin_business, data: AdminZoneMappers.FromResponseToModelDetails(response_edit_admin_business.data)
        })
      )
    );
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
  
  getStatuses(): Observable<ResponsesBase<Statuses[]>>
  {
    return this.api.get<ResponsesBase<ResponsesStatuses[]>>(`${this.Base_Path_Statuses}`)
    .pipe(
      map(responses_statuses => ({
          ...responses_statuses, data: AdminZoneMappers.FromResponseToModelStatusesList(responses_statuses.data)
        })
      )
    );
  }

  forgotPasswordAdmin(admin_zone_perfil_request: RequestAdminZone): Observable<ResponsesBase<null>>
  {
    return this.api.post<ResponsesBase<null>>(`${this.Base_Path}/forgot-password`, admin_zone_perfil_request);
  }

}
