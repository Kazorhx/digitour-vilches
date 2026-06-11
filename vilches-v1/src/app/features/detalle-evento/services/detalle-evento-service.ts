import { Injectable, inject, signal } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { DetalleEventoResponses } from '../responses/detalle-evento-responses';
import { DetalleEventoMappers } from '../mappers/detalle-evento-mappers';
import { map } from 'rxjs/operators';
import { DetalleEventoModel } from '../models/detalle_evento.model';

@Injectable({
  providedIn: 'root',
})
export class DetalleEventoService {
  private api = inject(Api);

  private Base_Path = '/businesses';
  private Sub_Path = 'events';

  getEventDetails(id_business: number, id_event: number,): Observable<ResponsesBase<DetalleEventoModel>>
  {
    return this.api.get<ResponsesBase<DetalleEventoResponses>>(`${this.Base_Path}/${id_business}/${this.Sub_Path}/${id_event}`)
    .pipe(
      map(get_event_detail => ({
          ...get_event_detail, data: DetalleEventoMappers.FromResponseToModelDetalleEvento(get_event_detail.data)
        })
      )
    );
  }
}
