import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { CambioContrasenaAdmin } from '../models/cambio-contrasena-admin.model';
import { CambioContrasenaAdminMappers } from '../mappers/cambio-contrasena-admin-mappers';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class CambioContrasenaAdminService {
    private api = inject(Api);

    private Base_Path = 'users/reset-password';

    updateContrasena(token: string, contrasena: string): Observable<ResponsesBase<CambioContrasenaAdmin>> {
        const body = CambioContrasenaAdminMappers.ToRequest(token, contrasena);

        return this.api.post<ResponsesBase<any>>(this.Base_Path, body)
            .pipe(
                map(response => ({
                    ...response,
                    data: CambioContrasenaAdminMappers.ToResponse(response.data)
                }))
            );
    }
}   