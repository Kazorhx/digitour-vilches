// LOGIN USER ADMIN....
export interface AuthUser
{
    id: number;
    name: string;
    email: string;
    phone: string;
    role_id?: number;
}

export interface AuthAdminResponse
{
    user_type: string;
    token: string;
    user: AuthUser;
}

export interface APIAuthResponseBase<AuthAdminResponse>
{
    success: boolean;
    message: string;
    code: number;
    data: AuthAdminResponse | null;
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

// ADMINISTRADOR AUTENTICADO....
export interface AdminAutenticated
{
    user_type: string;
    user: UserDataAutenticated;
}

export interface UserDataAutenticated
{
    id: number;
    name: string;
    email: string;
    phone: string;
}

export interface ForgotPassword
{
    email: string;
}