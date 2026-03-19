export interface DashboardResponseAges
{}

export interface DashboardResponseGenders
{}

export interface DashboardResponseCommunes
{}

export interface DashboardResponseBase<T>
{
    success: boolean;
    code: number;
    status: string;
    message: string;
    data: T;
}