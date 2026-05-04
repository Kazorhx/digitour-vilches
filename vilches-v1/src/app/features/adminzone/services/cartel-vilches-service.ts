import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponsesCartelVilches } from '../responses/responseadminbusiness';
import { RequestsCartelVilches } from '../requests/requestadminzone';
import { ResponsesRegiones } from '../responses/responseadminbusiness';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { CartelVilchesModel } from '../models/cartel-vilches.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartelVilchesService {
  private api = inject(Api);
  
  private Base_Path = '/organizations/1/display';

  getCartelVilches(): Observable<ResponsesBase<CartelVilchesModel>>
  {
    return this.api.get<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}`)
    .pipe(
      map(get_cartel_vilches => ({
        ...get_cartel_vilches, data: AdminZoneMappers.FromResponseToModelCartelVilches(get_cartel_vilches.data)
        })
      )
    );
  }

  updateCartelVilches(cartel_vilches: Partial<CartelVilchesModel>): Observable<ResponsesBase<CartelVilchesModel>>
  {
    const request_cartel_vilches = AdminZoneMappers.FromModelToRequestCartelVilches(cartel_vilches);
    
    return this.api.patch<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}`, request_cartel_vilches)
    .pipe(
      map(response_cartel_vilches => ({
          ...response_cartel_vilches, data: AdminZoneMappers.FromResponseToModelCartelVilches(response_cartel_vilches.data)
        })
      )
    );
  }
}
