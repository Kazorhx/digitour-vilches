import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { CambioContrasena } from "../models/cambio-contrasena.model";
import { CambioContrasenaMappers } from "../mappers/cambio-contrasena-mappers";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
export class CambioContrasenaService {
    private api = inject(Api);

    private Base_Path = 'vilches/cambio-contrasena';

    getContrasena(id: number): Observable<ResponsesBase<CambioContrasena>> {
        return this.api.get<ResponsesBase<CambioContrasena>>(`${this.Base_Path}/${id}`)
            .pipe(
                map(cambio_contrasena => ({
                    ...cambio_contrasena, data: CambioContrasenaMappers.ToResponse(cambio_contrasena.data)
                }))
            );
    }

    updateContrasena(token: string, contraseña: string): Observable<ResponsesBase<CambioContrasena>> {

        const cambio_contrasena = CambioContrasenaMappers.ToRequest(token, contraseña);

        return this.api.put<ResponsesBase<CambioContrasena>>(`${this.Base_Path}/${token}`, cambio_contrasena)
            .pipe(
                map(cambio_contrasena => ({
                    ...cambio_contrasena, data: CambioContrasenaMappers.ToResponse(cambio_contrasena.data)
                }))
            );
    }
}