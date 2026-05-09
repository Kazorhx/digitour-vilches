import { PackModel } from '../models/packs.model';
import { ResponsePackDetail, ResponsePacksList } from '../responses/packs.response';
import { RequestUpdatePack } from '../requests/packs.request';

export class PacksMapper {
    static FromResponseToModel(response: ResponsePacksList | ResponsePackDetail): PackModel {
        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.header,
            texto1: response.text_1 || '',
            texto2: response.text_2 || undefined,
            texto3: response.text_3 || undefined,
            slug: response.slug || '',
            imagenPrincipalUrl: (response as any).main_image_url || response.main_image || undefined
        };
    }

    static FromModelToRequest(model: Partial<PackModel>): Partial<RequestUpdatePack> {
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
