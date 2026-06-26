import { DetalleEventoModel, InscripcionesEventosTuristaModel } from "../models/detalle_evento.model";
import { DetalleEventoResponses, ResponsesInscripcionesEventosTurista } from "../responses/detalle-evento-responses";

export class DetalleEventoMappers
{
    static FromResponseToModelDetalleEvento(detalle_evento_response: DetalleEventoResponses): DetalleEventoModel
    {
        return {
            id: detalle_evento_response.id,
            business_id: detalle_evento_response.business_id,
            title: detalle_evento_response.title,
            header: detalle_evento_response.header,
            text_1: detalle_evento_response.text_1,
            text_2: detalle_evento_response.text_2,
            main_image_url: detalle_evento_response.main_image_url,
            event_datetime: detalle_evento_response.event_datetime,
            reward_points: detalle_evento_response.reward_points,
            capacity: detalle_evento_response.capacity,
            organizers: detalle_evento_response.organizers,
        };
    }

    static FromResponseToModelInscripcionEventosTurista(responses_inscripciones_eventos_turistas: ResponsesInscripcionesEventosTurista): InscripcionesEventosTuristaModel
    {
        return {
            id: responses_inscripciones_eventos_turistas.id,
            business_id: responses_inscripciones_eventos_turistas.business_id,
            title: responses_inscripciones_eventos_turistas.title,
            description: responses_inscripciones_eventos_turistas.description,
        };
    }
    
    static FromResponseToModelInscripcionEventosTuristaList(responses_inscripciones_eventos_turistas_list: ResponsesInscripcionesEventosTurista[]): InscripcionesEventosTuristaModel[]
    {
        return responses_inscripciones_eventos_turistas_list.map(this.FromResponseToModelInscripcionEventosTurista);
    }
}