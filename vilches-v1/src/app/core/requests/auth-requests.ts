export interface AuthLoginRequest
{
    email: string;
    password: string;
}

export interface RequestRegisterTourist
{
    nickname: string;
    password: string;
    email: string;
}

export interface RequestsForgotPassword
{
    email: string;
}