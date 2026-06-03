import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { map } from "rxjs/operators";
import { SociosModel } from "../models/socios.model";
import { SociosMappers } from "../mappers/socios-mappers";
import { ResponceSocios, ResponseCategorias } from "../responses/responsesocios";
import { CategoriaModel } from "../models/categorias.model";

@Injectable({
    providedIn: 'root',
})

export class SociosService {
    private api = inject(Api);
    private readonly Base_Path = '/businesses/profiles';
    private readonly Category_Path = '/business-categories';

    getSocios(): Observable<ResponsesBase<SociosModel[]>> {
        return this.api.get<ResponsesBase<ResponceSocios[]>>(`${this.Base_Path}`)
            .pipe(
                map(get_socios => ({
                    ...get_socios, data: SociosMappers.FromResponseToModleSociosIndex(get_socios.data)
                }))
            )
    }

    getCategoriasSocios(): Observable<ResponsesBase<CategoriaModel[]>> {
        return this.api.get<ResponsesBase<ResponseCategorias[]>>(`${this.Category_Path}`)
            .pipe(
                map(get_socios_categorias => ({
                    ...get_socios_categorias, data: SociosMappers.FromResponseToModleSociosCategoriasIndex(get_socios_categorias.data)
                }))
            )
    }
}