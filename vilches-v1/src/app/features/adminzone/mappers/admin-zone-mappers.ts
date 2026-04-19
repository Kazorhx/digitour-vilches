import { AdminZone } from "../models/adminzone";
import { CartelVilches, Regiones } from "../models/cartel-vilches.model";
import { RequestsCartelVilches } from "../requests/requestadminzone";
import { ResponseAdminBusiness } from "../responses/responseadminbusiness";
import { ResponsesCartelVilches } from "../responses/responseadminbusiness";
import { ResponsesRegiones } from "../responses/responseadminbusiness";

export class AdminZoneMappers
{
    static ToResponse(model_admin_zone: AdminZone): ResponseAdminBusiness
    {
        return {
            id: model_admin_zone.id,
            name: model_admin_zone.name,
            phone: model_admin_zone.phone,
            email: model_admin_zone.email,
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