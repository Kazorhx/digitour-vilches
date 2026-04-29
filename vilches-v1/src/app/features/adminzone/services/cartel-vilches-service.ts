import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponsesCartelVilches } from '../responses/responseadminbusiness';
import { RequestsCartelVilches } from '../requests/requestadminzone';
import { ResponsesRegiones } from '../responses/responseadminbusiness';
import { AdminZoneMappers } from '../mappers/admin-zone-mappers';
import { CartelVilchesModel, Regiones } from '../models/cartel-vilches.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartelVilchesService {
  private api = inject(Api);
  
  private Base_Path = 'cartel-vilches';
  private Base_Path_Regiones = 'regiones';

  getCartelVilches(): Observable<ResponsesBase<CartelVilchesModel>>
  {
    return this.api.get<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}/1`)
    .pipe(
      map(get_cartel_vilches => ({
        ...get_cartel_vilches, data: AdminZoneMappers.FromResponseToModelCartelVilches(get_cartel_vilches.data)
        })
      )
    );
  }
  
  getRegiones(): Observable<ResponsesBase<Regiones[]>>
  {
    return this.api.get<ResponsesBase<ResponsesRegiones[]>>(`${this.Base_Path_Regiones}`)
    .pipe(
      map(get_regiones => ({
        ...get_regiones, data: get_regiones.data.map(mapper_get_regiones => 
          AdminZoneMappers.FromResponseToModelRegiones(mapper_get_regiones))
        })
      )
    );
  }

  updateCartelVilches(cartel_vilches: Partial<CartelVilchesModel>): Observable<ResponsesBase<CartelVilchesModel>>
  {
    const request_cartel_vilches = AdminZoneMappers.FromModelToRequestCartelVilches(cartel_vilches);
    
    return this.api.put<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}/1`, request_cartel_vilches)
    .pipe(
      map(response_cartel_vilches => ({
          ...response_cartel_vilches, data: AdminZoneMappers.FromResponseToModelCartelVilches(response_cartel_vilches.data)
        })
      )
    );
  }
}
