import { AdminZone, Rows } from "../models/adminzone";
import { CartelVilches, Regiones } from "../models/cartel-vilches.model";
import { RequestsCartelVilches } from "../requests/requestadminzone";
import { ResponseAdminBusiness, ResponseRows } from "../responses/responseadminbusiness";
import { ResponsesCartelVilches } from "../responses/responseadminbusiness";
import { ResponsesRegiones } from "../responses/responseadminbusiness";

export class AdminZoneMappers
{
    static ToResponse(model_admin_zone: AdminZone): ResponseAdminBusiness
    {
        return {
            columns: model_admin_zone.columns,
            rows: model_admin_zone.rows,
        };
    }

    static FromResponseToModel(model_admin_zone_rows: Rows): ResponseRows
    {
        return {
            id: model_admin_zone_rows.id,
            name: model_admin_zone_rows.name,
            phone: model_admin_zone_rows.phone,
            email: model_admin_zone_rows.email,
        };
    }
    
    static ToResponseCartelVilches(model_cartel_vilches: CartelVilches): ResponsesCartelVilches
    {
        return {
            region_id: model_cartel_vilches.region_id,
            color_titulo: model_cartel_vilches.color_titulo,
            eslogan: model_cartel_vilches.eslogan,
            atractivos: model_cartel_vilches.atractivos,
            region: model_cartel_vilches.region
        };
    }

    static ToResponseRegiones(model_regiones: Regiones): ResponsesRegiones
    {
        return {
            id: model_regiones.id,
            nombre: model_regiones.nombre,
        };
    }

    // SOLICITUDES....
    static ToRequestCartelVilches(model_cartel_vilches: Partial<CartelVilches>): Partial<RequestsCartelVilches>
    {
        return {
            region_id: model_cartel_vilches.region_id,
            color_titulo: model_cartel_vilches.color_titulo,
            eslogan: model_cartel_vilches.eslogan,
            atractivos: model_cartel_vilches.atractivos,
        };
    }
}