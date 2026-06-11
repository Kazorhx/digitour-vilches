import { DetallePacksModel } from "../models/detalle-pack.model";
import { DetallePacksResponses } from "../responses/detalles-pack-responses";

export class DetallePacksMappers
{
    static FromResponseToModelPackDetails(detalles_packs_responses: DetallePacksResponses): DetallePacksModel
    {
        return {
            id: detalles_packs_responses.id,
            business_id: detalles_packs_responses.business_id,
            title: detalles_packs_responses.title,
            header: detalles_packs_responses.header,
            text_1: detalles_packs_responses.text_1,
            text_2: detalles_packs_responses.text_2,
            main_image_url: detalles_packs_responses.main_image_url,
            organizers: detalles_packs_responses.organizers,
        };
    }
}