import { PerfilComunas } from "./perfil-comunas";

export interface PerfilModel {
    user_type: string;
    user: PerfilUser;

}

export interface PerfilUser {
    id: number;
    nickname: string;
    phone: string | null;
    email: string;
    code: string;
    commune: PerfilComunas;
    birth_year: string | null;
    gender: string | null;
    points: string;
    created_at: string;
    updated_at: string;
}
