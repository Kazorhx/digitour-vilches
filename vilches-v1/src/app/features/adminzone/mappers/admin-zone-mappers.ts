import { AdminZone, Rows, RowsDetails, Statuses } from "../models/adminzone";
import { UserDataAutenticated } from "../../../core/models/auth.model";
import { ResponseAdminBusiness, ResponseRows, ResponseRowsDetails, ResponsesStatuses } from "../responses/responseadminbusiness";
import { ResponseUserAutenticated } from "../../../core/responses/auth-responses";
import { RequestAdminZone, RequestPerfilAdminZona } from "../requests/requestadminzone";
import { RequestsEditAdminBusiness } from "../requests/requests-admin-business";

export class AdminZoneMappers
{
    static FromResponseToModel(response_admin_zone: ResponseAdminBusiness): AdminZone
    {
        return {
            columns: response_admin_zone.columns,
            rows: response_admin_zone.rows,
        };
    }

    static FromResponseToModelDetails(response_admin_zone_rows: ResponseRowsDetails): RowsDetails
    {
        return {
            id: response_admin_zone_rows.id,
            name: response_admin_zone_rows.name,
            phone: response_admin_zone_rows.phone,
            email: response_admin_zone_rows.email,
            status_id: response_admin_zone_rows.status_id,
            business: response_admin_zone_rows.business,
        };
    }

    static FromResponseToModelPerfilAdmin(response_admin_zone_rows: ResponseUserAutenticated): UserDataAutenticated
    {
        return {
            id: response_admin_zone_rows.id,
            name: response_admin_zone_rows.name,
            phone: response_admin_zone_rows.phone,
            email: response_admin_zone_rows.email,
        };
    }

    static FromResponseToModelStatusesList(responses_statuses_list: ResponsesStatuses[]): Statuses[]
    {
        return responses_statuses_list.map(this.FromResponseToModelStatuses);
    }

    static FromResponseToModelStatuses(responses_statuses: ResponsesStatuses): Statuses
    {
        return {
            id: responses_statuses.id,
            name: responses_statuses.name,
        };
    }

    // MAPPER ENVIAR CORREO ENLACE AL ADMIN NEGOCIO....
    static FromModelToRequestsCreateAdminBusiness(model_rows_admin: Rows): RequestAdminZone
    {
        return {
            email: model_rows_admin.email
        };
    }
    
    static FromModelToRequestPerfilAdmin(model_perfil_admin_autenticated: Partial<UserDataAutenticated> & { password?: string }): Partial<RequestPerfilAdminZona>
    {
        const request: Partial<RequestPerfilAdminZona> = {
            name: model_perfil_admin_autenticated.name,
            email: model_perfil_admin_autenticated.email,
            phone: model_perfil_admin_autenticated.phone,
        };

        if (model_perfil_admin_autenticated.password) {
            request.password = model_perfil_admin_autenticated.password;
        }

        return request;
    }

    static FromModelToRequestEditAdminBusiness(model_edit_admin_business: Partial<RowsDetails>): Partial<RequestsEditAdminBusiness>
    {
        return {
            name: model_edit_admin_business.name,
            email: model_edit_admin_business.email,
            phone: model_edit_admin_business.phone,
            status_id: model_edit_admin_business.status_id,
        };
    }
}