import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { PackModel } from '../models/packs.model';
import { ResponsePacksList, ResponsePackDetail } from '../responses/packs.response';
import { PacksMapper } from '../mappers/packs.mapper';
import { RequestUpdatePack } from '../requests/packs.request';

@Injectable({
  providedIn: 'root'
})
export class PacksService {
  private api = inject(Api);

  getPacks(businessId: number): Observable<ResponsesBase<PackModel[]>> {
    return this.api.get<ResponsesBase<ResponsePacksList[]>>(`/businesses/${businessId}/packs`).pipe(
      map(response => ({
        ...response,
        data: response.data.map(item => PacksMapper.FromResponseToModel(item))
      }))
    );
  }

  getPackDetail(businessId: number, packId: number): Observable<ResponsesBase<PackModel>> {
    return this.api.get<ResponsesBase<ResponsePackDetail>>(`/businesses/${businessId}/packs/${packId}`).pipe(
      map(response => ({
        ...response,
        data: PacksMapper.FromResponseToModel(response.data)
      }))
    );
  }

  createPack(businessId: number, formData: FormData): Observable<ResponsesBase<PackModel>> {
    return this.api.post<ResponsesBase<ResponsePackDetail>>(`/businesses/${businessId}/packs`, formData).pipe(
      map(response => ({
        ...response,
        data: PacksMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updatePack(businessId: number, packId: number, packData: Partial<PackModel>): Observable<ResponsesBase<PackModel>> {
    const requestPayload = PacksMapper.FromModelToRequest(packData);
    return this.api.put<ResponsesBase<ResponsePackDetail>>(`/businesses/${businessId}/packs/${packId}`, requestPayload).pipe(
      map(response => ({
        ...response,
        data: PacksMapper.FromResponseToModel(response.data)
      }))
    );
  }

  updateImagenPack(businessId: number, packId: number, file: File): Observable<ResponsesBase<any>> {
    const formData = new FormData();
    formData.append('main_image', file);
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/packs/${packId}/main-image`, formData);
  }

  deletePack(businessId: number, packId: number): Observable<ResponsesBase<any>> {
    return this.api.delete<ResponsesBase<any>>(`/businesses/${businessId}/packs/${packId}`);
  }

  restorePack(businessId: number, packId: number): Observable<ResponsesBase<any>> {
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/packs/${packId}/restore`, {});
  }
}
