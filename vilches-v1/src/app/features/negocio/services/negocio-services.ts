import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { map } from "rxjs/operators";
import { NegocioMappers } from "../mappers/negocio-mappers";
import { NegocioModel } from "../models/negocio.model";
import { NegocioPacks } from "../models/negocio-packs";
import { NegocioServicios } from "../models/negocio-servicios";
import { NegocioPromocion } from "../models/negocio-promocion";
import { NegocioEventos } from "../models/negocio-eventos";

@Injectable({
    providedIn: 'root',
})
export class NegocioService {
    private api = inject(Api);
    private readonly Base_Path = '/businesses';

    getNegocio(id: number): Observable<ResponsesBase<NegocioModel>> {
        return this.api.get<ResponsesBase<NegocioModel>>(`${this.Base_Path}/${id}/public-profile`)
            .pipe(
                map(get_negocio => ({
                    ...get_negocio, data: NegocioMappers.FromResponseToModelNegocio(get_negocio.data)
                }))
            );
    }

    getPacks(id: number): Observable<ResponsesBase<NegocioPacks[]>> {
        return this.api.get<ResponsesBase<NegocioPacks[]>>(`${this.Base_Path}/${id}/packs`)
            .pipe(
                map(get_negocio_packs => ({
                    ...get_negocio_packs, data: NegocioMappers.FromResponseToPacks(get_negocio_packs.data)
                }))
            );
    }

    getServicios(id: number): Observable<ResponsesBase<NegocioServicios[]>> {
        return this.api.get<ResponsesBase<NegocioServicios[]>>(`${this.Base_Path}/${id}/services`)
            .pipe(
                map(get_negocio_servicios => ({
                    ...get_negocio_servicios, data: NegocioMappers.FromResponseToServicios(get_negocio_servicios.data)
                }))
            );
    }

    getPromociones(id: number): Observable<ResponsesBase<NegocioPromocion[]>> {
        return this.api.get<ResponsesBase<NegocioPromocion[]>>(`${this.Base_Path}/${id}/promotions`)
            .pipe(
                map(get_negocio_promociones => ({
                    ...get_negocio_promociones, data: NegocioMappers.FromResponseToPromociones(get_negocio_promociones.data)
                }))
            );
    }

    getEventos(id: number): Observable<ResponsesBase<NegocioEventos[]>> {
        return this.api.get<ResponsesBase<NegocioEventos[]>>(`${this.Base_Path}/${id}/events`)
            .pipe(
                map(get_negocio_eventos => ({
                    ...get_negocio_eventos, data: NegocioMappers.FromResponseToEventos(get_negocio_eventos.data)
                }))
            );
    }
}