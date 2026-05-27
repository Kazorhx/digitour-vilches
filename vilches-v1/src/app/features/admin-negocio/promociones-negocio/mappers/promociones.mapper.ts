import { PromocionModel } from '../models/promociones.model';
import { ResponsePromocionDetail, ResponsePromocionesList } from '../responses/promociones.response';
import { RequestUpdatePromocion } from '../requests/promociones.request';

export class PromocionesMapper {
    static FromResponseToModel(response: ResponsePromocionesList | ResponsePromocionDetail): PromocionModel {
        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.header,
            texto1: response.text_1,
            texto2: response.text_2 || undefined,
            texto3: response.text_3 || undefined,
            slug: response.slug,
            imagenPrincipalUrl: (response as any).main_image_url || response.main_image || undefined
        };
    }

    static FromModelToRequest(model: Partial<PromocionModel>): Partial<RequestUpdatePromocion> {
        return {
            title: model.titulo,
            header: model.encabezado,
            text_1: model.texto1,
            text_2: model.texto2 || null,
            text_3: model.texto3 || null,
            slug: model.slug
        };
    }
}
