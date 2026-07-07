import { PerfilComunas } from "../models/perfil-comunas";

export interface ResponsePerfil {
    user_type: string;
    user: ResponseUser;
}

export interface ResponseUser {
    id: number;
    nickname: string;
    phone: string | null;
    email: string;
    code: string;
    commune: PerfilComunas;
    birth_year: string | null;
    gender: string | null;
    points: string;
    softdeleted: boolean;
    created_at: string;
    updated_at: string;
}

export interface CancelarRegistracionResponse {
  success: boolean;
  message?: string;
  code?: number;
}