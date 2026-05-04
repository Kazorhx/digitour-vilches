import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { PerfilModel } from "../models/perfil.model";
import { PerfilMappers } from "../mappers/perfil-mappers";
import { map } from "rxjs/operators";
import { ResponsePerfil } from "../responses/responseperfil";

@Injectable({
    providedIn: 'root',
})
export class PerfilService {
    private api = inject(Api);
    private Base_Path = '/me/tourist';

    getPerfil(): Observable<ResponsesBase<PerfilModel>> {
        return this.api.get<ResponsesBase<ResponsePerfil>>(`${this.Base_Path}`)
            .pipe(
                map(get_perfil => ({
                    ...get_perfil, data: PerfilMappers.FromResponseToModelPerfil(get_perfil.data)
                }))
            );
    }

    updatePerfil(perfil: PerfilModel): Observable<ResponsesBase<PerfilModel>> {
        return this.api.put<ResponsesBase<ResponsePerfil>>(`${this.Base_Path}`, perfil)
            .pipe(
                map(update_perfil => ({
                    ...update_perfil, data: PerfilMappers.FromResponseToModelPerfil(update_perfil.data)
                }))
            );
    }
}