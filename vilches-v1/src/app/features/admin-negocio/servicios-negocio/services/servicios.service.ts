import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { ServicioModel } from '../models/servicios.model';
import { ServiciosMapper } from '../mappers/servicios.mapper';
import { ResponseServiciosList, ResponseServicioDetail } from '../responses/servicios.response';
import { RequestServicioUpdate } from '../requests/servicios.request';

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {
  private api = inject(Api);

  getServicios(businessId: number): Observable<ResponsesBase<ServicioModel[]>> {
    return this.api.get<ResponsesBase<ResponseServiciosList[]>>(`/businesses/${businessId}/services`)
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelList(response.data)
        }))
      );
  }

  getServicio(businessId: number, serviceId: number): Observable<ResponsesBase<ServicioModel>> {
    return this.api.get<ResponsesBase<ResponseServicioDetail>>(`/businesses/${businessId}/services/${serviceId}`)
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelDetail(response.data)
        }))
      );
  }

  createServicio(businessId: number, data: FormData): Observable<ResponsesBase<ServicioModel>> {
    return this.api.post<ResponsesBase<ResponseServicioDetail>>(`/businesses/${businessId}/services`, data)
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelDetail(response.data)
        }))
      );
  }

  updateServicio(businessId: number, serviceId: number, data: Partial<ServicioModel>): Observable<ResponsesBase<ServicioModel>> {
    const requestData: RequestServicioUpdate = ServiciosMapper.fromModelToRequestUpdate(data);
    return this.api.put<ResponsesBase<ResponseServicioDetail>>(`/businesses/${businessId}/services/${serviceId}`, requestData)
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelDetail(response.data)
        }))
      );
  }

  updateImagenServicio(businessId: number, serviceId: number, imagen: File): Observable<ResponsesBase<ServicioModel>> {
    const formData = new FormData();
    formData.append('main_image', imagen);
    return this.api.post<ResponsesBase<ResponseServicioDetail>>(`/businesses/${businessId}/services/${serviceId}/main-image`, formData)
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelDetail(response.data)
        }))
      );
  }

  deleteServicio(businessId: number, serviceId: number): Observable<ResponsesBase<null>> {
    return this.api.delete<ResponsesBase<null>>(`/businesses/${businessId}/services/${serviceId}`);
  }

  restoreServicio(businessId: number, serviceId: number): Observable<ResponsesBase<ServicioModel>> {
    return this.api.post<ResponsesBase<ResponseServicioDetail>>(`/businesses/${businessId}/services/${serviceId}/restore`, {})
      .pipe(
        map(response => ({
          ...response,
          data: ServiciosMapper.fromResponseToModelDetail(response.data)
        }))
      );
  }
}
