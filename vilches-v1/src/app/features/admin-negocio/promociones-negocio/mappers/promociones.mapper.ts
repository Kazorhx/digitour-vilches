import { PromocionModel } from '../models/promociones.model';
import { ResponsePromocionDetail, ResponsePromocionesList } from '../responses/promociones.response';
import { RequestUpdatePromocion } from '../requests/promociones.request';

export class PromocionesMapper {
    static FromResponseToModel(response: ResponsePromocionesList | ResponsePromocionDetail): PromocionModel {
        const rawPoints = response.required_points !== null && response.required_points !== undefined ? response.required_points : 
                          ((response as any).price !== null && (response as any).price !== undefined ? (response as any).price : 
                          ((response as any).service_price !== null && (response as any).service_price !== undefined ? (response as any).service_price : undefined));

        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.description ? response.description.substring(0, 80) : '',
            texto1: response.description,
            texto2: response.highlight_text || undefined,
            texto3: rawPoints !== undefined ? String(rawPoints) : undefined,
            slug: response.title ? response.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') : '',
            imagenPrincipalUrl: response.main_image_url || response.main_image || undefined,
            available_promotions: response.available_promotions !== null && response.available_promotions !== undefined ? response.available_promotions : 0
        };
    }

    static FromModelToRequest(model: Partial<PromocionModel>): RequestUpdatePromocion {
        const highlightVal = model.texto2 || '';
        const pctMatch = highlightVal.match(/(\d+)\s*%/);
        const discount = pctMatch ? Number(pctMatch[1]) : 10; // Default to 10% if not found in text

        // Strip non-digit characters (e.g. dots or commas from thousands separator) to prevent "1.000" parsing as "1"
        const pointsCleaned = model.texto3 ? model.texto3.replace(/\D/g, '') : '0';
        const pointsVal = Number(pointsCleaned || 0);

        // Calculate service_price so that (service_price * discount_percentage) / 100 equals pointsVal
        const servicePrice = discount > 0 ? Math.round((pointsVal * 100) / discount) : pointsVal;

        return {
            title: model.titulo || '',
            description: model.texto1 || '',
            service_price: servicePrice,
            discount_percentage: discount,
            available_promotions: model.available_promotions !== undefined ? model.available_promotions : 0
        };
    }
}
