import { EventoModel } from '../models/eventos.model';
import { ResponseEventoDetail, ResponseEventosList } from '../responses/eventos.response';
import { RequestUpdateEvento } from '../requests/eventos.request';

export class EventosMapper {
    static FromResponseToModel(response: ResponseEventosList | ResponseEventoDetail): EventoModel {
        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.header,
            texto1: response.text_1,
            texto2: response.text_2 || undefined,
            texto3: response.text_3 || undefined,
            slug: response.slug,
            fechaHoraEvento: new Date(response.event_datetime),
            imagenPrincipalUrl: response.main_image || undefined
        };
    }

    static FromModelToRequest(model: Partial<EventoModel>): Partial<RequestUpdateEvento> {
        let formattedDate = '';
        if (model.fechaHoraEvento) {
            const d = model.fechaHoraEvento;
            formattedDate = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:00`;
        }

        return {
            title: model.titulo,
            header: model.encabezado,
            text_1: model.texto1,
            text_2: model.texto2 || null,
            text_3: model.texto3 || null,
            slug: model.slug,
            event_datetime: formattedDate !== '' ? formattedDate : undefined
        };
    }
}
