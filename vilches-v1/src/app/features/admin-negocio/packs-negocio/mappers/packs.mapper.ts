import { PackModel } from '../models/packs.model';
import { ResponsePackDetail, ResponsePacksList } from '../responses/packs.response';
import { RequestUpdatePack } from '../requests/packs.request';

export class PacksMapper {
    static FromResponseToModel(response: ResponsePacksList | ResponsePackDetail): PackModel {
        let colabIds: number[] = [];
        if ((response as any).collaborators) {
            const colabs = (response as any).collaborators;
            if (Array.isArray(colabs)) {
                colabIds = colabs.map((c: any) => typeof c === 'object' && c !== null ? (c.id || c.business_id) : Number(c)).filter(Boolean);
            }
        }
        if (colabIds.length === 0) {
            if ((response as any).collaborator_business_id) {
                colabIds = [Number((response as any).collaborator_business_id)];
            } else if (response.text_2) {
                colabIds = response.text_2.split(',').map((x: string) => Number(x.trim())).filter((x: number) => !isNaN(x));
            }
        }

        const timestamp = new Date().getTime();
        let rawImgUrl = (response as any).main_image_url || response.main_image || undefined;
        if (rawImgUrl && !rawImgUrl.includes('?v=')) {
            rawImgUrl = `${rawImgUrl}?v=${timestamp}`;
        }

        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.header,
            texto1: response.text_1 || '',
            texto2: response.text_2 || undefined,
            texto3: response.text_3 || undefined,
            slug: response.slug || '',
            imagenPrincipalUrl: rawImgUrl,
            colaboradorId: colabIds.length ? colabIds[0] : null,
            colaboradorIds: colabIds
        };
    }

    static FromModelToRequest(model: Partial<PackModel>): Partial<RequestUpdatePack> {
        const firstColabId = model.colaboradorIds && model.colaboradorIds.length ? model.colaboradorIds[0] : (model.colaboradorId || null);

        const payload: any = {
            title: model.titulo,
            text_1: model.texto1,
            text_2: model.texto2 || null,
            text_3: model.texto3 || null,
            slug: model.slug,
            collaborator_business_id: firstColabId,
            collaborators: model.colaboradorIds || []
        };

        if (model.encabezado !== undefined && model.encabezado !== null && model.encabezado !== '') {
            payload.header = model.encabezado;
        }

        return payload;
    }
}
