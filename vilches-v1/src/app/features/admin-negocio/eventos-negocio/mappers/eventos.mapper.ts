import { EventoModel } from '../models/eventos.model';
import { ResponseEventoDetail, ResponseEventosList } from '../responses/eventos.response';
import { RequestUpdateEvento } from '../requests/eventos.request';

export class EventosMapper {
    static FromResponseToModel(response: ResponseEventosList | ResponseEventoDetail): EventoModel {
        const rawPointsVal = response.text_3 !== null && response.text_3 !== undefined ? response.text_3 : 
                             (((response as any).reward_points !== null && (response as any).reward_points !== undefined) ? `Puntos: ${(response as any).reward_points}` : undefined);

        const parsedCapacity = (response as any).capacity !== undefined && (response as any).capacity !== null 
            ? (response as any).capacity 
            : (response.text_2 && response.text_2.includes('Cupo: ') ? Number(response.text_2.replace('Cupo: ', '')) : null);

        const parsedRewardPoints = (response as any).reward_points !== undefined && (response as any).reward_points !== null
            ? Number((response as any).reward_points)
            : (response.text_3 && response.text_3.includes('Puntos: ') ? Number(response.text_3.replace('Puntos: ', '')) : 0);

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
            texto3: rawPointsVal || undefined,
            slug: response.slug || '',
            fechaHoraEvento: EventosMapper.parseDate(response.event_datetime),
            imagenPrincipalUrl: rawImgUrl,
            capacity: parsedCapacity,
            reward_points: parsedRewardPoints,
            colaboradorId: colabIds.length ? colabIds[0] : null,
            colaboradorIds: colabIds
        };
    }

    static FromModelToRequest(model: Partial<EventoModel>): RequestUpdateEvento {
        let formattedDate = '';
        if (model.fechaHoraEvento) {
            const d = model.fechaHoraEvento;
            const day = d.getDate().toString().padStart(2, '0');
            const month = (d.getMonth() + 1).toString().padStart(2, '0');
            const year = d.getFullYear();
            const hours = d.getHours().toString().padStart(2, '0');
            const minutes = d.getMinutes().toString().padStart(2, '0');
            formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:00`;
        }

        const payload: any = {
            title: model.titulo || '',
            text_1: model.texto1 || '',
            text_2: model.texto2 || '',
            slug: model.slug || '',
            event_datetime: formattedDate
        };

        if (model.encabezado !== undefined && model.encabezado !== null && model.encabezado !== '') {
            payload.header = model.encabezado;
        }

        if (model.reward_points !== undefined && model.reward_points !== null) {
            payload.reward_points = Number(model.reward_points);
        }
        if (model.capacity !== undefined && model.capacity !== null) {
            payload.capacity = Number(model.capacity);
        }

        return payload;
    }

    static parseDate(dateStr: string | null | undefined): Date {
        if (!dateStr) return new Date();
        
        // Verificar si viene en formato DD/MM/YYYY HH:MM:SS
        const parts = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/);
        if (parts) {
            const day = parseInt(parts[1], 10);
            const month = parseInt(parts[2], 10) - 1;
            const year = parseInt(parts[3], 10);
            const hours = parseInt(parts[4], 10);
            const minutes = parseInt(parts[5], 10);
            const seconds = parseInt(parts[6], 10);
            return new Date(year, month, day, hours, minutes, seconds);
        }

        // Intentar reemplazar espacio por T para ISO
        const normalized = dateStr.replace(' ', 'T');
        const parsed = new Date(normalized);
        if (!isNaN(parsed.getTime())) return parsed;
        
        // Si falla, intentar directo
        const direct = new Date(dateStr);
        if (!isNaN(direct.getTime())) return direct;
        
        // Fallback
        return new Date();
    }
}
