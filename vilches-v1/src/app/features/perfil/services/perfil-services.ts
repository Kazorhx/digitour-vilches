import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { PerfilModel } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { PerfilMappers } from "../mappers/perfil-mappers";
import { map } from "rxjs/operators";
import { ResponsePerfil } from "../responses/responseperfil";

@Injectable({
    providedIn: 'root',
})
export class PerfilService {
    private api = inject(Api);
    private readonly Base_Path = '/me/tourist';
    private readonly Path_update = '/tourist/profile';
    private readonly Path_movimientos = '/tourist/profile/point-movements';

    getPerfil(): Observable<ResponsesBase<PerfilModel>> {
        return this.api.get<ResponsesBase<ResponsePerfil>>(`${this.Base_Path}`)
            .pipe(
                map(get_perfil => ({
                    ...get_perfil, data: PerfilMappers.FromResponseToModelPerfil(get_perfil.data)
                }))
            );
    }

    updatePerfil(perfil: PerfilModel): Observable<ResponsesBase<PerfilModel>> {

        const body = PerfilMappers.FromModelToRequest(perfil);

        return this.api.patch<ResponsesBase<ResponsePerfil>>(`${this.Path_update}`, body)
            .pipe(
                map((update_perfil: ResponsesBase<ResponsePerfil>) => {
                    return {
                        ...update_perfil, data: PerfilMappers.FromResponseToModelPerfil(update_perfil.data)
                    }
                })
            );
    }

    getMovements(): Observable<ResponsesBase<PerfilMovimientos>> {
        return this.api.get<ResponsesBase<PerfilMovimientos>>(`${this.Path_movimientos}`)
            .pipe(
                map(get_movimientos => ({
                    ...get_movimientos, data: PerfilMappers.FromResponseToMovimientos(get_movimientos.data)
                }))
            );
    }
}