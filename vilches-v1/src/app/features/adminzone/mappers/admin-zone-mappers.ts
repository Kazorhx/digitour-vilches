import { AdminZone } from "../models/adminzone";
import { ResponseAdminBusiness } from "../responses/responseadminbusiness";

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
}