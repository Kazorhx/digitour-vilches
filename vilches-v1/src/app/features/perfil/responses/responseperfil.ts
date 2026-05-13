export interface ResponsePerfil {
    user_type: string;
    user: ResponseUser;
}

export interface ResponseUser {
    id: number;
    nickname: string;
    phone: string;
    email: string;
    code: string;
    commune_id: number;
    birth_year: string;
    gender: string;
    points: string;
    softdeleted: boolean;
    created_at: string;
    updated_at: string;
}
