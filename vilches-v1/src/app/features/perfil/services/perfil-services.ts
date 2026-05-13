import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { PerfilModel } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { PerfilComunas } from "../models/perfil-comunas";
import { PerfilMappers } from "../mappers/perfil-mappers";
import { map } from "rxjs/operators";
import { ResponsePerfil } from "../responses/responseperfil";
import id from "@angular/common/locales/id";

@Injectable({
    providedIn: 'root',
})
export class PerfilService {
    private api = inject(Api);
    private readonly Base_Path = '/me/tourist/';
    private readonly Path_update = '/tourists';
    private readonly Path_movimientos = '/tourists';
    private readonly Path_comunas = '/communes';

    getPerfil(id: number): Observable<ResponsesBase<PerfilModel>> {
        return this.api.get<ResponsesBase<ResponsePerfil>>(`${this.Base_Path}` + id)
            .pipe(
                map(get_perfil => ({
                    ...get_perfil, data: PerfilMappers.FromResponseToModelPerfil(get_perfil.data)
                }))
            );
    }

    updatePerfil(perfil: PerfilModel): Observable<ResponsesBase<PerfilModel>> {
        const id = perfil.user.id
        const body = PerfilMappers.FromModelToRequest(perfil);

        return this.api.patch<ResponsesBase<ResponsePerfil>>(`${this.Path_update}/${id}/profile`, body)
            .pipe(
                map((update_perfil: ResponsesBase<ResponsePerfil>) => {
                    return {
                        ...update_perfil, data: PerfilMappers.FromResponseToModelPerfil(update_perfil.data)
                    }
                })
            );
    }

    getComunas(): Observable<ResponsesBase<PerfilComunas[]>> {
        return this.api.get<ResponsesBase<PerfilComunas[]>>(`${this.Path_comunas}`)
            .pipe(
                map(get_comunas => ({
                    ...get_comunas, data: PerfilMappers.FromResponseToComunas(get_comunas.data)
                }))
            );
    }

    getMovements(): Observable<ResponsesBase<PerfilMovimientos>> {
        return this.api.get<ResponsesBase<PerfilMovimientos>>(`${this.Path_movimientos}/${id}/point-movements`)
            .pipe(
                map(get_movimientos => ({
                    ...get_movimientos, data: PerfilMappers.FromResponseToMovimientos(get_movimientos.data)
                }))
            );
    }
}