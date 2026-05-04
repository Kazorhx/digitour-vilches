import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { OrganizacionDisplayModel } from '../models/organizacion.model';
import { ResponseOrganizationDisplay } from '../responses/organizacion.response';
import { RequestCreateOrganization } from '../requests/organizacion.request';
import { OrganizacionMapper } from '../mappers/organizacion.mapper';

@Injectable({
  providedIn: 'root'
})
export class OrganizacionApiService {
  private api = inject(Api);
  private idOrganizacion: number = 1; // ID de la organización (Vilches)

  // ── POST: Crear Organización ──────────────────────────────────────
  createOrganizacion(data: RequestCreateOrganization): Observable<ResponsesBase<any>> {
    return this.api.post<ResponsesBase<any>>(`/organizations`, data);
  }

  // ── GET: Obtener Display de Organización ──────────────────────────
  getDisplay(): Observable<ResponsesBase<OrganizacionDisplayModel>> {
    return this.api.get<ResponsesBase<ResponseOrganizationDisplay>>(`/organizations/${this.idOrganizacion}/display`).pipe(
      map(response => ({
        ...response,
        data: OrganizacionMapper.FromDisplayResponseToModel(response.data)
      }))
    );
  }

  // ── PATCH: Actualizar Display de Organización ─────────────────────
  updateDisplay(displayData: Partial<OrganizacionDisplayModel>): Observable<ResponsesBase<OrganizacionDisplayModel>> {
    const requestPayload = OrganizacionMapper.FromModelToDisplayRequest(displayData);
    return this.api.patch<ResponsesBase<ResponseOrganizationDisplay>>(`/organizations/${this.idOrganizacion}/display`, requestPayload).pipe(
      map(response => ({
        ...response,
        data: OrganizacionMapper.FromDisplayResponseToModel(response.data)
      }))
    );
  }
}
