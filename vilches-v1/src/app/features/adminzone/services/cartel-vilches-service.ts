import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponsesCartelVilches } from '../responses/responseadminbusiness';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { CartelVilches } from '../models/cartel-vilches.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartelVilchesService {
  private api = inject(Api);
  
  private Base_Path = 'cartel-vilches';

  getCartelVilches(): Observable<ResponsesBase<ResponsesCartelVilches>>
  {
    return this.api.get<ResponsesBase<CartelVilches>>(`${this.Base_Path}/1`)
    .pipe(
      map(get_cartel_vilches => ({
        ...get_cartel_vilches, data: AdminZoneMappers.ToResponseCartelVilches(get_cartel_vilches.data)
        })
      )
    );
  }
}
