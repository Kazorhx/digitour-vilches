import { NegocioEventos } from "../models/negocio-eventos";
import { NegocioPacks } from "../models/negocio-packs";
import { NegocioPromocion } from "../models/negocio-promocion";
import { NegocioServicios } from "../models/negocio-servicios";
import { NegocioModel } from "../models/negocio.model";
import { ResponseNegocio } from "../responses/responsenegocio";

export class NegocioMappers {

    static FromResponseToModelNegocio(model_negocio: ResponseNegocio): NegocioModel {
        return {
            id: model_negocio.id,
            organization: model_negocio.organization,
            category: null,
            status: model_negocio.status,
            profile: {
                title: model_negocio.profile.title,
                header: model_negocio.profile.header,
                text_1: model_negocio.profile.text_1,
                text_2: model_negocio.profile.text_2,
                text_3: model_negocio.profile.text_3,
                contact_details: model_negocio.profile.contact_details,
                social_media: model_negocio.profile.social_media,
                header_image_url: model_negocio.profile.header_image_url,
                gallery_images: model_negocio.profile.gallery_images || [],
                slug: model_negocio.profile.slug
            }
        };
    }

    static FromResponseToPacks(negocio_packs: any[]): NegocioPacks[] {
        return negocio_packs.map((pack: any) => ({
            id: pack.id,
            title: pack.title,
            header: pack.header,
            main_image_url: pack.main_image_url
        }));
    }

    static FromResponseToServicios(negocio_servicios: any[]): NegocioServicios[] {
        return negocio_servicios.map((servicio: any) => ({
            id: servicio.id,
            title: servicio.title,
            description: servicio.description,
            main_image_url: servicio.main_image_url
        }));
    }

    static FromResponseToPromociones(negocio_promociones: any[]): NegocioPromocion[] {
        return negocio_promociones.map((promocion: any) => ({
            id: promocion.id,
            title: promocion.title,
            description: promocion.description,
            highlight_text: promocion.highlight_text || '',
            discount_percentage: promocion.discount_percentage || 0,
            required_points: promocion.required_points || 0,
            available_promotions: promocion.available_promotions || 0,
            is_unlimited: promocion.is_unlimited || false,
            main_image_url: promocion.main_image_url
        }));
    }

    static FromResponseToEventos(negocio_eventos: any[]): NegocioEventos[] {
        return negocio_eventos.map((evento: any) => ({
            id: evento.id,
            title: evento.title,
            header: evento.header,
            main_image_url: evento.main_image_url,
            event_datetime: new Date(evento.event_datetime)
        }));
    }

}