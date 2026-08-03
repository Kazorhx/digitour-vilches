import { PerfilModel, PerfilUser } from "../models/perfil.model";
import { PerfilMovimientos } from "../models/perfil-movimientos";
import { ResponsePerfil, ResponseUser } from "../responses/responseperfil";
import { RequestPerfil } from "../requests/requestperfil";
import { PerfilComunas } from "../models/perfil-comunas";
import { PerfilEventos } from "../models/perfil-eventos";
import { CategoriasPerfil } from "../models/perfil-categorias";

export class PerfilMappers {

    static FromResponseToModelPerfil(response_perfil: any): PerfilModel {
        let userSource = response_perfil?.user ? response_perfil.user : (response_perfil?.data ? response_perfil.data : response_perfil);

        const limpiarCampo = (val: any) => {
            if (!val || String(val).trim() === '') return '';
            return String(val).trim();
        };

        let phoneValue = limpiarCampo(userSource?.phone);
        
        if (phoneValue.startsWith('+569')) {
            phoneValue = phoneValue.substring(4);
        } else if (phoneValue.startsWith('569')) {
            phoneValue = phoneValue.substring(3);
        }

        const mappedUser: PerfilUser = {
            id: userSource?.id || 0,
            nickname: userSource?.nickname || '',
            email: userSource?.email || '',
            code: userSource?.code || '',
            points: userSource?.points || '0',
            created_at: userSource?.created_at || '',
            updated_at: userSource?.updated_at || '',
            
            phone: phoneValue,
            birth_year: limpiarCampo(userSource?.birth_year),
            gender: limpiarCampo(userSource?.gender),
            
            commune: {
                id: userSource?.commune?.id || 0,
                name: (userSource?.commune?.name && userSource.commune.name.trim() !== null) 
                    ? userSource.commune.name.trim() 
                    : 'No registrado'
            }
        };

        return {
            user_type: response_perfil?.user_type || 'tourist',
            user: mappedUser
        };
    }

    static FromModelToRequest(model: PerfilModel): RequestPerfil {
        const tieneComuna = model.user.commune && 
                            model.user.commune.id !== null && 
                            Number(model.user.commune.id) > 0;

        let finalPhone = null;
        if (model.user.phone && model.user.phone.trim() !== '') {
            const phoneClean = model.user.phone.trim();
            if (phoneClean.startsWith('569')) {
                finalPhone = phoneClean;
            } else if (phoneClean.startsWith('+569')) {
                finalPhone = phoneClean.replace('+', '');
            } else {
                finalPhone = `569${phoneClean}`;
            }
        }

        const request: RequestPerfil = {
            id: model.user.id,
            nickname: model.user.nickname,
            email: model.user.email,
            code: model.user.code,
            points: String(model.user.points || '0'),
            
            phone: finalPhone,
            birth_year: (model.user.birth_year && String(model.user.birth_year).trim() !== '') ? String(model.user.birth_year).trim() : null,
            gender: (model.user.gender && model.user.gender.trim() !== '') ? model.user.gender.trim() : null,
            
            commune_id: null,
            commune: null
        };

        if (tieneComuna) {
            request.commune_id = String(model.user.commune.id);
            request.commune = model.user.commune.name ? model.user.commune.name.trim() : null;
        } else {
            request.commune_id = null;
            request.commune = null;
        }

        return request;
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
            business_id: eventos.business_id,
            title: eventos.title,
            description: eventos.description,
            main_image_url: eventos.main_image_url,
            event_datetime: eventos.event_datetime,
            reward_points: eventos.reward_points,
            capacity: eventos.capacity,
            is_unlimited_capacity: eventos.is_unlimited_capacity,
        }));
    }

    static FromResponseToCategorias(categorias_perfil: any): CategoriasPerfil {
        return {
            tourist_id: categorias_perfil?.tourist_id || 0,
            tourist_nickname: categorias_perfil?.tourist_nickname || '',
            tourist_code: categorias_perfil?.tourist_code || '',
            ranking_points: categorias_perfil?.ranking_points || 0,
            rank: categorias_perfil?.rank || null,
            rank_label: categorias_perfil?.rank_label || null
        };
    }
}