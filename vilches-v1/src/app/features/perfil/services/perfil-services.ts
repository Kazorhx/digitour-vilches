import { Injectable, inject } from "@angular/core";
import { Api } from "../../../core/services/api";
import { Observable } from "rxjs";
import { ResponsesBase } from "../../../core/responses/responses-base";
import { PerfilModel } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { PerfilComunas } from "../models/perfil-comunas";
import { PerfilMappers } from "../mappers/perfil-mappers";
import { ResponsePerfil } from "../responses/responseperfil";
import { map } from "rxjs/operators";
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PerfilEventos } from "../models/perfil-eventos";
import { RequestCambioContrasena } from "../requests/requestperfil";
import { CategoriasPerfil } from "../models/perfil-categorias";
import { CancelarRegistracionRequest } from "../requests/requestregistro";
import { CancelarRegistracionResponse } from "../responses/responseperfil";
import { EventRegistrationMapper } from "../mappers/registro-mappers";


@Injectable({
    providedIn: 'root',
})
export class PerfilService {
    private http = inject(HttpClient);
    private api = inject(Api);
    private readonly Base_Path = '/me/tourist/';
    private readonly Path_Toutist = '/tourists';
    private readonly Path_comunas = '/communes';
    private readonly Path_contrasena = "/tourists/forgot-password";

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

        return this.api.patch<ResponsesBase<ResponsePerfil>>(`${this.Path_Toutist}/${id}/profile`, body)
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

    getMovements(id: number): Observable<ResponsesBase<PerfilMovimientos>> {
        return this.api.get<ResponsesBase<PerfilMovimientos>>(`${this.Path_Toutist}/${id}/point-movements`)
            .pipe(
                map(get_movimientos => ({
                    ...get_movimientos, data: PerfilMappers.FromResponseToMovimientos(get_movimientos.data)
                }))
            );
    }

    getEventosPerfil(id: number): Observable<ResponsesBase<PerfilEventos[]>> {
        return this.api.get<ResponsesBase<PerfilEventos[]>>(`${this.Path_Toutist}/${id}/registered-events`)
            .pipe(
                map(get_perfil_eventos => ({
                    ...get_perfil_eventos, data: PerfilMappers.FromResponseToEventos(get_perfil_eventos.data)
                }))
            );
    }

    CambioContrasena(email: string): Observable<ResponsesBase<any>> {
        const body: RequestCambioContrasena = { email: email.trim() };

        return this.api.post<ResponsesBase<any>>(`${this.Path_contrasena}`, body);
    }

    getCategoriasPerfil(id: number): Observable<ResponsesBase<CategoriasPerfil>> {
        return this.api.get<ResponsesBase<any>>(`${this.Path_Toutist}/${id}/rank`)
            .pipe(
                map(get_categorias => ({
                    ...get_categorias, 
                    data: PerfilMappers.FromResponseToCategorias(get_categorias.data)
                }))
            );
    }

    cancelarInscripcion(request: CancelarRegistracionRequest): Observable<CancelarRegistracionResponse> {
        const url = `https://service.digitour.cl/obi/api/v1/events/${request.eventId}/tourists/${request.touristId}/registration`;

        const token = localStorage.getItem('token');

        const headers = new HttpHeaders({
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        });
        
        return this.http.delete<any>(url).pipe(
            map(response => EventRegistrationMapper.fromResponse(response))
        );
    }
}