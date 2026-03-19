export interface AuthLoginRequest
{
    email: string;
    password: string;
}

export interface AuthResponse
{
    id: number;
    name: string;
    email: string;
    role_id: number;
}

export interface APIResponseBase
{
    success: boolean;
    code: number;
    status: string;
    message: string;
    data: AuthResponse | null;
}