import { Injectable, inject, signal } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { DetallePacksResponses } from '../responses/detalles-pack-responses';
import { DetallePacksMappers } from '../mappers/detalles-pack-mappers';
import { map } from 'rxjs/operators';
import { DetallePacksModel } from '../models/detalle-pack.model';

@Injectable({
  providedIn: 'root',
})
export class DetallePackService {
  private api = inject(Api);

  private Base_Path = '/businesses';
  private Sub_Path = 'packs';

  getPacksDetails(id_business: number, id_pack: number): Observable<ResponsesBase<DetallePacksModel>>
  {
    return this.api.get<ResponsesBase<DetallePacksResponses>>(`${this.Base_Path}/${id_business}/${this.Sub_Path}/${id_pack}`)
    .pipe(
      map(get_packs_detail => ({
          ...get_packs_detail, data: DetallePacksMappers.FromResponseToModelPackDetails(get_packs_detail.data)
        })
      )
    );
  }
}
