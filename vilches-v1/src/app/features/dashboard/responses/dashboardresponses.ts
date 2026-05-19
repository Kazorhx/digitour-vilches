export interface MetricsDashboardResponse
{
    age_distribution: DashboardResponseAges[];
    gender_distribution: DashboardResponseGenders[];
    top_communes: DashboardResponseCommunes[];
}

export interface DashboardResponseAges
{
    // age_frecuente: string;
    label: string;
    range: string;
    total: number;
    percentage: number;
}

export interface DashboardResponseGenders
{
    label: string;
    total: number;
    percentage: number;
}

export interface DashboardResponseCommunes
{
    commune: string;
    total: number;
    percentage: number;
}

// export interface DashboardResponseBase<T>
// {
//     success: boolean;
//     code: number;
//     status: string;
//     message: string;
//     data: T;
// }