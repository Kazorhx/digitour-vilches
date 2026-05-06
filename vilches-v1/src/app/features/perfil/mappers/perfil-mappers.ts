import { PerfilModel } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { ResponsePerfil } from "../responses/responseperfil";
import { RequestPerfil } from "../requests/requestperfil";

export class PerfilMappers {

    static FromResponseToModelPerfil(response_perfil: ResponsePerfil): PerfilModel {
        return {
            user_type: response_perfil.user_type,
            user: response_perfil.user,
        };
    }

    static FromModelToRequest(model: PerfilModel): RequestPerfil {
        return {
            nickname: model.user.nickname,
            phone: model.user.phone,
            email: model.user.email,
            code: model.user.code,
            birth_year: model.user.birth_year,
            commune: model.user.commune,
            gender: model.user.gender,
            points: model.user.points
        };
    }

    static FromResponseToMovimientos(data: any): PerfilMovimientos {
        return {
            columns: data.columns || [],
            rows: data.rows || []
        };
    }
}