// LOGIN USER ADMIN....
export interface ResponsesAuthUser
{
    id: number;
    name: string;
    email: string;
    phone: string;
    role_id?: number;
    softdeleted: string;
    created_at: string;
    updated_at: string;
    role: UserRoleAutenticated;
    business?: AuthUserBusinessResponses;
}

export interface AuthUserBusinessResponses
{
    id?: number;
    responsible_user_id?: number;
}

export interface AuthAdminResponse
{
    user_type: string;
    token: string;
    user: ResponsesAuthUser;
}

export interface APIAuthAdminResponseBase<AuthAdminResponse>
{
    success: boolean;
    message: string;
    code: number;
    data: AuthAdminResponse;
}

// LOGIN TURISTA....
export interface AuthTourist
{
    nickname: string;
    phone: string;
    email: string;
}

export interface AuthTouristResponse
{
    user_type: string;
    token: string;
    user: AuthTourist;
}

export interface APIAuthTouristResponseBase
{
    success: boolean;
    message: string;
    code: number;
    data: AuthTouristResponse | null;
}

// REGISTRO TURISTA....
export interface RegisterTouristResponseBase
{
    success: boolean;
    message: string;
    code: number;
    data: ResponsesRegisterTourist | null;
}

export interface ResponsesRegisterTourist
{
    user_type: string;
    token: string;
    user: ResponsesRegisterTouristData;
}

export interface ResponsesRegisterTouristData
{
    id: number;
    nickname: string;
    phone: string;
    email: string;
    points: number;
}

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