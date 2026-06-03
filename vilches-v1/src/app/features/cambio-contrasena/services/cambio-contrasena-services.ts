import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { CambioContrasenaMappers } from "../mappers/cambio-contrasena-mappers";

@Injectable({
    providedIn: 'root',
})
export class CambioContrasenaService {
    private api = inject(Api);

    private Base_Path = '/tourists/reset-password';

    updateContrasena(token: string, password: string): Observable<ResponsesBase<any>> {
        const bodyRequest = CambioContrasenaMappers.ToRequest(token, password);

        return this.api.post<ResponsesBase<any>>(`${this.Base_Path}`, bodyRequest);
    }
}