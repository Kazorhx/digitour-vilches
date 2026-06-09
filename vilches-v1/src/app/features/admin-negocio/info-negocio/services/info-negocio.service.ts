import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable, of } from 'rxjs';
import { ResponsesBase } from '../../../../core/responses/responses-base';

@Injectable({
  providedIn: 'root'
})
export class InfoNegocioService {
  private api = inject(Api);

  getInfoNegocio(businessId: number): Observable<ResponsesBase<any>> {
    return this.api.get<ResponsesBase<any>>(`/businesses/${businessId}/public-profile`);
  }

  updateInfoNegocio(businessId: number, data: any): Observable<ResponsesBase<any>> {
    return this.api.patch<ResponsesBase<any>>(`/businesses/${businessId}/public-profile`, data);
  }
}
