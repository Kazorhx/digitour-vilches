export interface DashboardResponseAges
{
    age_frecuente: string;
}

export interface DashboardResponseGenders
{
    gender: string;
    // total: number; No por ahora!
}

export interface DashboardResponseCommunes
{
    name: string;
    // total: number; No por ahora!
}

export interface DashboardResponseBase<T>
{
    success: boolean;
    code: number;
    status: string;
    message: string;
    data: T;
}