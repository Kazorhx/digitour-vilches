// ADMINISTRADOR AUTENTICADO....
export interface ResponseAdminAutenticated
{
    user_type: string;
    user: ResponseUserAutenticated;
}

export interface ResponseUserAutenticated
{
    id: number;
    name: string;
    email: string;
    phone: string;
    role_id: number;
    softdeleted: string;
    created_at: string;
    updated_at: string;
    role: UserRoleAutenticated;
}

export interface UserRoleAutenticated
{
    id: number;
    name: string;
    softdeleted: string;
    created_at: string;
    updated_at: string;
}