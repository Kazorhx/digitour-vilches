import { PerfilModel, PerfilUser } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { ResponsePerfil, ResponseUser } from "../responses/responseperfil";
import { RequestPerfil } from "../requests/requestperfil";
import { PerfilComunas } from "../models/perfil-comunas";
import { PerfilEventos } from "../models/perfil-eventos";

export class PerfilMappers {

    static FromResponseToModelPerfil(response_perfil: ResponsePerfil): PerfilModel {
        const user: ResponseUser = response_perfil.user;

        const mappedUser: PerfilUser = {
            id: user.id,
            nickname: user.nickname,
            phone: user.phone || '',
            email: user.email,
            code: user.code,
            birth_year: user.birth_year || '',
            gender: user.gender || '',
            points: user.points || '0',
            created_at: user.created_at,
            updated_at: user.updated_at,
            commune: {
                id: user?.commune?.id || 0,
                name: user?.commune?.name || 'No registrado'
            }
        };

        return {
            user_type: response_perfil.user_type,
            user: mappedUser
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
            commune_id: String(model.user.commune.id),
            commune: model.user.commune.name,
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

    static FromResponseToEventos(eventos_perfil: any): PerfilEventos[] {
        return eventos_perfil.map((eventos: any) => ({
            id: eventos.id,
            title: eventos.title,
            header: eventos.header,
            main_image_url: eventos.main_image_url,
            event_datetime: eventos.event_datetime
        }));
    }
}