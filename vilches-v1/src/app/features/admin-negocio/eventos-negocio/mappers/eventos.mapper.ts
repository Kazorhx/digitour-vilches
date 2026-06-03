import { EventoModel } from '../models/eventos.model';
import { ResponseEventoDetail, ResponseEventosList } from '../responses/eventos.response';
import { RequestUpdateEvento } from '../requests/eventos.request';

export class EventosMapper {
    static FromResponseToModel(response: ResponseEventosList | ResponseEventoDetail): EventoModel {
        const rawPointsVal = response.text_3 !== null && response.text_3 !== undefined ? response.text_3 : 
                             (((response as any).reward_points !== null && (response as any).reward_points !== undefined) ? `Puntos: ${(response as any).reward_points}` : undefined);

        return {
            id: response.id,
            titulo: response.title,
            encabezado: response.header,
            texto1: response.text_1 || '',
            texto2: response.text_2 || undefined,
            texto3: rawPointsVal || undefined,
            slug: response.slug || '',
            fechaHoraEvento: EventosMapper.parseDate(response.event_datetime),
            imagenPrincipalUrl: (response as any).main_image_url || response.main_image || undefined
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
            formattedDate = `${day}/${month}/${year} ${hours}:${minutes}:00`;
        }

        const puntosCleaned = model.texto3 ? model.texto3.replace(/\D/g, '') : '0';

        return {
            title: model.titulo || '',
            header: model.encabezado || '',
            text_1: model.texto1 || '',
            text_2: model.texto2 || null,
            text_3: model.texto3 || null,
            slug: model.slug || '',
            event_datetime: formattedDate,
            reward_points: Number(puntosCleaned || 0)
        };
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
