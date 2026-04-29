import { AdminZone, Rows } from "../models/adminzone";
import { CartelVilchesModel, Regiones } from "../models/cartel-vilches.model";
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
            region_id: response_cartel_vilches.region_id,
            color_titulo: response_cartel_vilches.color_titulo,
            eslogan: response_cartel_vilches.eslogan,
            atractivos: response_cartel_vilches.atractivos,
            region: response_cartel_vilches.region
        };
    }

    static FromResponseToModelRegiones(response_regiones: ResponsesRegiones): Regiones
    {
        return {
            id: response_regiones.id,
            nombre: response_regiones.nombre,
        };
    }

    // SOLICITUDES....
    static FromModelToRequestCartelVilches(model_cartel_vilches: Partial<CartelVilchesModel>): Partial<RequestsCartelVilches>
    {
        return {
            region_id: model_cartel_vilches.region_id,
            color_titulo: model_cartel_vilches.color_titulo,
            eslogan: model_cartel_vilches.eslogan,
            atractivos: model_cartel_vilches.atractivos,
        };
    }
}