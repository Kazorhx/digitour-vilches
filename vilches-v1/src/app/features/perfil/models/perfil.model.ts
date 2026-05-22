import { PerfilComunas } from "./perfil-comunas";

export interface PerfilModel {
    user_type: string;
    user: PerfilUser;

}

export interface PerfilUser {
    id: number;
    nickname: string;
    phone: string;
    email: string;
    code: string;
    commune: PerfilComunas;
    birth_year: string;
    gender: string;
    points: string;
    created_at: string;
    updated_at: string;
}
