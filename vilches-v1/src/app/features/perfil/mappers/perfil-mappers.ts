import { PerfilModel } from "../models/perfil.model";
import { ResponsePerfil } from "../responses/responseperfil";

export class PerfilMappers {

    static FromResponseToModelPerfil(response_perfil: ResponsePerfil): PerfilModel {
        return {
            user_type: response_perfil.user_type,
            user: response_perfil.user,
        };
    }
}