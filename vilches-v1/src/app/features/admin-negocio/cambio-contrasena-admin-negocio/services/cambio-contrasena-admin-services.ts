import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { ResponsesBase } from '../../../../core/responses/responses-base';
import { CambioContrasenaAdminMappers } from '../mappers/cambio-contrasena-admin-mappers';

@Injectable({
    providedIn: 'root',
})
export class CambioContrasenaAdminService {
    private api = inject(Api);

    private Base_Path = '/users/reset-password';

    updateContrasenaAdmin(token: string, contrasena: string): Observable<ResponsesBase<any>> {
        const body = CambioContrasenaAdminMappers.ToRequest(token, contrasena);

        return this.api.post<ResponsesBase<any>>(`${this.Base_Path}`, body);
    }
}   