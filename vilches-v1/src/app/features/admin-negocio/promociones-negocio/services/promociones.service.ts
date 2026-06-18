import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { PromocionModel } from '../models/promociones.model';
import { ResponsePromocionesList, ResponsePromocionDetail } from '../responses/promociones.response';
import { PromocionesMapper } from '../mappers/promociones.mapper';
import { RequestUpdatePromocion } from '../requests/promociones.request';

@Injectable({
  providedIn: 'root'
})
export class PromocionesService {
  private api = inject(Api);

  getPromociones(businessId: number): Observable<ResponsesBase<PromocionModel[]>> {
    return this.api.get<ResponsesBase<ResponsePromocionesList[]>>(`/businesses/${businessId}/promotions`).pipe(
      map(response => ({
        ...response,
        data: response.data.map(item => PromocionesMapper.FromResponseToModel(item))
      }))
    );
  }

  getPromocionesDisponibles(businessId: number): Observable<ResponsesBase<PromocionModel[]>> {
    return this.api.get<ResponsesBase<ResponsePromocionesList[]>>(`/businesses/${businessId}/promotions/available-for-redemption`).pipe(
      map(response => ({
        ...response,
        data: response.data.map(item => PromocionesMapper.FromResponseToModel(item))
      }))
    );
  }

  getPromocionDetail(businessId: number, promotionId: number): Observable<ResponsesBase<PromocionModel>> {
    return this.api.get<ResponsesBase<ResponsePromocionDetail>>(`/businesses/${businessId}/promotions/${promotionId}`).pipe(
      map(response => ({
        ...response,
        data: PromocionesMapper.FromResponseToModel(response.data)
      }))
    );
  }

  createPromocion(businessId: number, formData: FormData): Observable<ResponsesBase<PromocionModel>> {
    return this.api.post<ResponsesBase<ResponsePromocionDetail>>(`/businesses/${businessId}/promotions`, formData).pipe(
      map(response => ({
        ...response,
        data: PromocionesMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updatePromocion(businessId: number, promotionId: number, promoData: Partial<PromocionModel>): Observable<ResponsesBase<PromocionModel>> {
    const requestPayload = PromocionesMapper.FromModelToRequest(promoData);
    return this.api.put<ResponsesBase<ResponsePromocionDetail>>(`/businesses/${businessId}/promotions/${promotionId}`, requestPayload).pipe(
      map(response => ({
        ...response,
        data: PromocionesMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updateImagenPromocion(businessId: number, promotionId: number, file: File): Observable<ResponsesBase<any>> {
    const formData = new FormData();
    formData.append('main_image', file);
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/promotions/${promotionId}/main-image`, formData);
  }

  deletePromocion(businessId: number, promotionId: number): Observable<ResponsesBase<any>> {
    return this.api.delete<ResponsesBase<any>>(`/businesses/${businessId}/promotions/${promotionId}`);
  }

  restorePromocion(businessId: number, promotionId: number): Observable<ResponsesBase<any>> {
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/promotions/${promotionId}/restore`, {});
  }
}
