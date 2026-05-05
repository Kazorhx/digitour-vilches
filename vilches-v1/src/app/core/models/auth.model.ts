export interface AuthLoginRequest
{
    email: string;
    password: string;
}

// LOGIN USER ADMIN....
export interface AuthUser
{
    name: string;
    role_id: number;
}

export interface AuthResponse
{
    // id: number;
    // name: string;
    // email: string;
    // role_id: number;
    user_type: string;
    token: string;
    user: AuthUser;
}

export interface APIAuthResponseBase
{
    success: boolean;
    message: string;
    // status: string;
    code: number;
    data: AuthResponse | null;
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
    // status: string;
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