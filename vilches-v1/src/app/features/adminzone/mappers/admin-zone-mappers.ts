import { AdminZone, Rows } from "../models/adminzone";
import { CartelVilchesModel } from "../models/cartel-vilches.model";
import { RequestsCartelVilches } from "../requests/requestadminzone";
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
    
    static FromResponseToModelCartelVilches(response_cartel_vilches: ResponsesCartelVilches): CartelVilchesModel
    {
        return {
            display_config: response_cartel_vilches.display_config,
        };
    }

    // SOLICITUDES....
    static FromModelToRequestCartelVilches(model_cartel_vilches: Partial<CartelVilchesModel>): Partial<RequestsCartelVilches>
    {
        return {
            display_config: model_cartel_vilches.display_config,
        };
    }
}