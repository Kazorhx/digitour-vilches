// LOGIN USER ADMIN....
export interface AuthUser
{
    id: number;
    name: string;
    email: string;
    phone: string;
    role_id?: number;
    business?: AuthUserBusiness;
}

// BUSINESS NULL....
export interface AuthUserBusiness
{
    id?: number;
    responsible_user_id?: number;
}

export interface AuthAdmin
{
    user_type: string;
    token: string;
    user: AuthUser;
}

export interface APIAuthResponseBase<AuthAdmin>
{
    success: boolean;
    message: string;
    code: number;
    data: AuthAdmin | null;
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