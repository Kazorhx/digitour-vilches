import { PromocionModel } from '../models/promociones.model';
import { ResponsePromocionDetail, ResponsePromocionesList } from '../responses/promociones.response';
import { RequestUpdatePromocion } from '../requests/promociones.request';

export class PromocionesMapper {
    static FromResponseToModel(response: ResponsePromocionesList | ResponsePromocionDetail): PromocionModel {
        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.description ? response.description.substring(0, 80) : '',
            texto1: response.description,
            texto2: response.highlight_text || undefined,
            texto3: response.required_points !== null && response.required_points !== undefined ? String(response.required_points) : undefined,
            slug: response.title ? response.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') : '',
            imagenPrincipalUrl: response.main_image_url || response.main_image || undefined
        };
    }

    static FromModelToRequest(model: Partial<PromocionModel>): RequestUpdatePromocion {
        const highlightVal = model.texto2 || '';
        const pctMatch = highlightVal.match(/(\d+)\s*%/);
        const discount = pctMatch ? Number(pctMatch[1]) : 10; // Default to 10% if not found in text

        return {
            title: model.titulo || '',
            description: model.texto1 || '',
            service_price: model.texto3 ? Number(model.texto3) : 0,
            discount_percentage: discount,
            available_promotions: 0 // Default to unlimited (0)
        };
    }
}
