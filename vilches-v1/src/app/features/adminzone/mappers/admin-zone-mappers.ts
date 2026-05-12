import { AdminZone, Rows } from "../models/adminzone";
import { UserDataAutenticated } from "../../../core/models/auth.model";
import { ResponseAdminBusiness, ResponseRows } from "../responses/responseadminbusiness";
import { ResponseUserAutenticated } from "../../../core/responses/auth-responses";
import { RequestAdminZone, RequestPerfilAdminZona } from "../requests/requestadminzone";

export class AdminZoneMappers
{
    static FromResponseToModel(response_admin_zone: ResponseAdminBusiness): AdminZone
    {
        return {
            columns: response_admin_zone.columns,
            rows: response_admin_zone.rows,
        };
    }

    static FromResponseToModelDetails(response_admin_zone_rows: ResponseRows): Rows
    {
        return {
            id: response_admin_zone_rows.id,
            name: response_admin_zone_rows.name,
            phone: response_admin_zone_rows.phone,
            email: response_admin_zone_rows.email,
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

    // MAPPER ENVIAR CORREO ENLACE AL ADMIN NEGOCIO....
    static FromModelToRequestsCreateAdminBusiness(model_rows_admin: Rows): RequestAdminZone
    {
        return {
            email: model_rows_admin.email
        };
    }
    
    static FromModelToRequestPerfilAdmin(model_perfil_admin_autenticated: Partial<UserDataAutenticated>): Partial<RequestPerfilAdminZona>
    {
        return {
            name: model_perfil_admin_autenticated.name,
            email: model_perfil_admin_autenticated.email,
            phone: model_perfil_admin_autenticated.phone,
        };
    }
}