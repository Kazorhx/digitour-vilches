import { ServicioModel } from '../models/servicios.model';
import { ResponseServiciosList, ResponseServicioDetail } from '../responses/servicios.response';
import { RequestServicioUpdate } from '../requests/servicios.request';

export class ServiciosMapper {
    static fromResponseToModelList(responses: ResponseServiciosList[]): ServicioModel[] {
        const timestamp = new Date().getTime();
        return responses.map(response => {
            let rawUrl = (response as any).main_image_url || response.main_image || undefined;
            if (rawUrl && !rawUrl.includes('?v=')) {
                rawUrl = `${rawUrl}?v=${timestamp}`;
            }
            return {
                id: response.id,
                titulo: response.title,
                descripcion: response.description,
                imagenPrincipalUrl: rawUrl
            };
        });
    }

    static fromResponseToModelDetail(response: ResponseServicioDetail): ServicioModel {
        const timestamp = new Date().getTime();
        let rawUrl = (response as any).main_image_url || response.main_image || undefined;
        if (rawUrl && !rawUrl.includes('?v=')) {
            rawUrl = `${rawUrl}?v=${timestamp}`;
        }
        return {
            id: response.id,
            titulo: response.title,
            descripcion: response.description,
            imagenPrincipalUrl: rawUrl
        };
    }

    static fromModelToRequestUpdate(model: Partial<ServicioModel>): RequestServicioUpdate {
        return {
            title: model.titulo || '',
            description: model.descripcion || ''
        };
    }
}
