export interface AuthLoginRequest
{
    correo: string;
    contrasena: string;
}

export interface AuthResponse
{
    id: number;
    nombre: string;
    apellido: string;
    tipouser: number;
}

export interface APIResponseBase
{
    success: boolean;
    code: number;
    status: string;
    message: string;
    data: AuthResponse | null;
}