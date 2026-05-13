import { PerfilModel } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { ResponsePerfil } from "../responses/responseperfil";
import { RequestPerfil } from "../requests/requestperfil";
import { PerfilComunas } from "../models/perfil-comunas";

export class PerfilMappers {

    static FromResponseToModelPerfil(response_perfil: ResponsePerfil): PerfilModel {
        return {
            user_type: response_perfil.user_type,
            user: response_perfil.user,
        };
    }

    static FromModelToRequest(model: PerfilModel): RequestPerfil {
        return {
            id: model.user.id,
            nickname: model.user.nickname,
            phone: model.user.phone,
            email: model.user.email,
            code: model.user.code,
            birth_year: model.user.birth_year,
            commune_id: Number(model.user.commune_id),
            gender: model.user.gender,
            points: model.user.points
        };
    }

    static FromResponseToMovimientos(movimientos_perfil: any): PerfilMovimientos {
        return {
            columns: movimientos_perfil.columns || [],
            rows: movimientos_perfil.rows || []
        };
    }

    static FromResponseToComunas(comunas_perfil: any): PerfilComunas[] {
        return comunas_perfil.map((comuna: any) => ({
            id: comuna.id,
            name: comuna.name
        }));
    }
}