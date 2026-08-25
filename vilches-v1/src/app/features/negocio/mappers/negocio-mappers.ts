import { NegocioEventos } from "../models/negocio-eventos";
import { NegocioPacks } from "../models/negocio-packs";
import { NegocioPromocion } from "../models/negocio-promocion";
import { NegocioServicios } from "../models/negocio-servicios";
import { NegocioModel } from "../models/negocio.model";
import { ResponseNegocio } from "../responses/responsenegocio";

export class NegocioMappers {

    static FromResponseToModelNegocio(model_negocio: any): NegocioModel {
        const profile = model_negocio.profile || model_negocio;
        return {
            id: model_negocio.id,
            organization: model_negocio.organization || profile.title || 'Negocio Local',
            category: model_negocio.category || null,
            status: model_negocio.status,
            profile: {
                title: profile.title || 'Negocio Local',
                header: profile.header || '',
                text_1: profile.text_1 || '',
                text_2: profile.text_2 || null,
                text_3: profile.text_3 ? {
                    geolocation_reference: profile.text_3.geolocation_reference || '',
                    opening_hours: profile.text_3.opening_hours || '',
                    physical_address: profile.text_3.physical_address || ''
                } : null,
                contact_details: {
                    phone: profile.contact_details?.phone || '',
                    call_phone: profile.contact_details?.call_phone || '',
                    email: profile.contact_details?.email || ''
                },
                social_media: profile.social_media ? {
                    instagram: profile.social_media.instagram || '',
                    facebook: profile.social_media.facebook || ''
                } : null,
                header_image_url: profile.header_image_url || profile.header_image || 'assets/images/page-img/cabins.png',
                gallery_images: profile.gallery_images || profile.gallery || [],
                slug: profile.slug || ''
            }
        };
    }

    static FromResponseToPacks(negocio_packs: any[]): NegocioPacks[] {
        return negocio_packs.map((pack: any) => ({
            id: pack.id,
            title: pack.title,
            text_1: pack.text_1,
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
            promotion_type: promocion.promotion_type,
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
        return negocio_eventos.map((eventos: any) => ({
            id: eventos.id,
            business_id: eventos.business_id,
            title: eventos.title,
            text_1: eventos.text_1,
            main_image_url: eventos.main_image_url,
            event_datetime: eventos.event_datetime,
            reward_points: eventos.reward_points,
            capacity: eventos.capacity,
            is_unlimited_capacity: eventos.is_unlimited_capacity,
        }));
    }
}