import { PromocionModel } from '../models/promociones.model';
import { ResponsePromocionDetail, ResponsePromocionesList } from '../responses/promociones.response';
import { RequestUpdatePromocion } from '../requests/promociones.request';

export class PromocionesMapper {
    static FromResponseToModel(response: ResponsePromocionesList | ResponsePromocionDetail): PromocionModel {
        const rawPoints = response.required_points !== null && response.required_points !== undefined ? response.required_points : 
                          ((response as any).price !== null && (response as any).price !== undefined ? (response as any).price : 
                          ((response as any).service_price !== null && (response as any).service_price !== undefined ? (response as any).service_price : undefined));

        const timestamp = new Date().getTime();
        let rawImgUrl = response.main_image_url || response.main_image || undefined;
        if (rawImgUrl && !rawImgUrl.includes('?v=')) {
            rawImgUrl = `${rawImgUrl}?v=${timestamp}`;
        }

        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.description ? response.description.substring(0, 80) : '',
            texto1: response.description,
            texto2: response.highlight_text || undefined,
            texto3: rawPoints !== undefined ? String(rawPoints) : undefined,
            slug: response.title ? response.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') : '',
            imagenPrincipalUrl: rawImgUrl,
            available_promotions: response.available_promotions !== null && response.available_promotions !== undefined ? response.available_promotions : 0,
            promotion_type: response.promotion_type || (response.service_price ? 'discount' : 'gift'),
            service_price: response.service_price !== null && response.service_price !== undefined ? Number(response.service_price) : undefined,
            discount_percentage: response.discount_percentage !== null && response.discount_percentage !== undefined ? Number(response.discount_percentage) : undefined,
            discount_amount: response.discount_amount !== null && response.discount_amount !== undefined ? Number(response.discount_amount) : undefined,
            required_points: response.required_points !== null && response.required_points !== undefined ? Number(response.required_points) : undefined,
            highlight_text: response.highlight_text || undefined,
            is_unlimited: response.is_unlimited === true || response.is_unlimited === 1 || (response.available_promotions === 0 && (response as any).is_unlimited !== false),
            can_modify_pricing: response.can_modify_pricing === true || response.can_modify_pricing === 1,
            cash_amount_to_pay: response.cash_amount_to_pay !== null && response.cash_amount_to_pay !== undefined ? Number(response.cash_amount_to_pay) : undefined
        };
    }

    static FromModelToRequest(model: Partial<PromocionModel>): any {
        if (model.promotion_type === 'gift') {
            const req: any = {
                title: model.titulo || '',
                description: model.texto1 || '',
                required_points: model.required_points !== undefined ? Number(model.required_points) : 0,
                available_promotions: model.available_promotions !== undefined ? Number(model.available_promotions) : 0
            };
            if (model.highlight_text) {
                req.highlight_text = model.highlight_text;
            }
            return req;
        } else {
            return {
                title: model.titulo || '',
                description: model.texto1 || '',
                service_price: model.service_price !== undefined ? Number(model.service_price) : 0,
                discount_percentage: model.discount_percentage !== undefined ? Number(model.discount_percentage) : 0,
                available_promotions: model.available_promotions !== undefined ? Number(model.available_promotions) : 0
            };
        }
    }
}
