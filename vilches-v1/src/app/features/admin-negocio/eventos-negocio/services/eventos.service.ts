import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { EventoModel } from '../models/eventos.model';
import { ResponseEventosList, ResponseEventoDetail } from '../responses/eventos.response';
import { EventosMapper } from '../mappers/eventos.mapper';
import { RequestUpdateEvento } from '../requests/eventos.request';

@Injectable({
  providedIn: 'root'
})
export class EventosService {
  private api = inject(Api);

  getEventos(businessId: number): Observable<ResponsesBase<EventoModel[]>> {
    return this.api.get<ResponsesBase<ResponseEventosList[]>>(`/businesses/${businessId}/events`).pipe(
      map(response => ({
        ...response,
        data: response.data.map(item => EventosMapper.FromResponseToModel(item))
      }))
    );
  }

  getRegisteredTourists(businessId: number, eventId: number): Observable<any> {
    return this.api.get<any>(`/businesses/${businessId}/events/${eventId}/registered-tourists`);
  }

  getEventoDetail(businessId: number, eventId: number): Observable<ResponsesBase<EventoModel>> {
    return this.api.get<ResponsesBase<ResponseEventoDetail>>(`/businesses/${businessId}/events/${eventId}`).pipe(
      map(response => ({
        ...response,
        data: EventosMapper.FromResponseToModel(response.data)
      }))
    );
  }

  createEvento(businessId: number, formData: FormData): Observable<ResponsesBase<EventoModel>> {
    return this.api.post<ResponsesBase<ResponseEventoDetail>>(`/businesses/${businessId}/events`, formData).pipe(
      map(response => ({
        ...response,
        data: EventosMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updateEvento(businessId: number, eventId: number, eventoData: Partial<EventoModel>): Observable<ResponsesBase<EventoModel>> {
    const requestPayload = EventosMapper.FromModelToRequest(eventoData);
    return this.api.put<ResponsesBase<ResponseEventoDetail>>(`/businesses/${businessId}/events/${eventId}`, requestPayload).pipe(
      map(response => ({
        ...response,
        data: EventosMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updateImagenEvento(businessId: number, eventId: number, file: File): Observable<ResponsesBase<any>> {
    const formData = new FormData();
    formData.append('main_image', file);
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/events/${eventId}/main-image`, formData);
  }

  deleteEvento(businessId: number, eventId: number): Observable<ResponsesBase<any>> {
    return this.api.delete<ResponsesBase<any>>(`/businesses/${businessId}/events/${eventId}`);
  }

  restoreEvento(businessId: number, eventId: number): Observable<ResponsesBase<any>> {
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/events/${eventId}/restore`, {});
  }
}
