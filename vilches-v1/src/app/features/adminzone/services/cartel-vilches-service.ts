import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { ResponsesCartelVilches, ResponsesPresentation } from '../responses/responses-cartel-vilches';
import { CartelVilchesMappers } from '../mappers/cartel-vilches-mappers';
import { CartelVilchesModel, Presentation } from '../models/cartel-vilches.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartelVilchesService {
  private api = inject(Api);
  
  private Base_Path = '/organizations/1';

  getCartelVilches(): Observable<ResponsesBase<CartelVilchesModel>>
  {
    return this.api.get<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}/display`)
    .pipe(
      map(get_cartel_vilches => ({
        ...get_cartel_vilches, data: CartelVilchesMappers.FromResponseToModelCartelVilches(get_cartel_vilches.data)
        })
      )
    );
  }

  updateCartelVilches(cartel_vilches: Partial<CartelVilchesModel>): Observable<ResponsesBase<CartelVilchesModel>>
  {
    const request_cartel_vilches = CartelVilchesMappers.FromModelToRequestCartelVilches(cartel_vilches);
    
    return this.api.patch<ResponsesBase<ResponsesCartelVilches>>(`${this.Base_Path}/display`, request_cartel_vilches)
    .pipe(
      map(response_cartel_vilches => ({
          ...response_cartel_vilches, data: CartelVilchesMappers.FromResponseToModelCartelVilches(response_cartel_vilches.data)
        })
      )
    );
  }
  
  getPresentation(): Observable<ResponsesBase<Presentation>>
  {
    return this.api.get<ResponsesBase<ResponsesPresentation>>(`${this.Base_Path}/presentation`)
    .pipe(
      map(get_presentation => ({
        ...get_presentation, data: CartelVilchesMappers.FromResponseToModelPresentation(get_presentation.data)
      })
      )
    );
  }

  updatePresentation(model_presentation: Partial<Presentation>): Observable<ResponsesBase<Presentation>>
  {
    const request_presentation = CartelVilchesMappers.FromModelToRequestPresentation(model_presentation);
    
    return this.api.patch<ResponsesBase<ResponsesPresentation>>(`${this.Base_Path}/presentation`, request_presentation)
    .pipe(
      map(response_presentation => ({
          ...response_presentation, data: CartelVilchesMappers.FromResponseToModelPresentation(response_presentation.data)
        })
      )
    );
  }
}
