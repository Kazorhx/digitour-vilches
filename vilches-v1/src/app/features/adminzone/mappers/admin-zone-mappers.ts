import { AdminZone, Rows } from "../models/adminzone";
import { CartelVilchesModel } from "../models/cartel-vilches.model";
import { RequestsCartelVilches, RequestsDisplayConfig, RequestPerfilAdminZona } from "../requests/requestadminzone";
import { ResponseAdminBusiness, ResponseRows } from "../responses/responseadminbusiness";
import { ResponsesCartelVilches } from "../responses/responseadminbusiness";
import { ResponsesRegiones } from "../responses/responseadminbusiness";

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
    
    static FromModelToRequestPerfilAdmin(model_rows_perfil_admin: Partial<Rows>): Partial<RequestPerfilAdminZona>
    {
        return {
            name: model_rows_perfil_admin.name,
            email: model_rows_perfil_admin.email,
            phone: model_rows_perfil_admin.phone,
        };
    }
    
    static FromResponseToModelCartelVilches(response_cartel_vilches: ResponsesCartelVilches): CartelVilchesModel
    {
        return {
            display_config: response_cartel_vilches.display_config,
        };
    }

    // SOLICITUDES....
    static FromModelToRequestCartelVilches(model_cartel_vilches: Partial<CartelVilchesModel>): Partial<RequestsDisplayConfig>
    {
        return {
            name_color: model_cartel_vilches.display_config?.name_color,
            slogan: model_cartel_vilches.display_config?.slogan,
            main_activities: model_cartel_vilches.display_config?.main_activities,
        };
    }
}