export interface MetricsDashboard
{
    age_distribution: DashboardAges[];
    gender_distribution: DashboardGenders[];
    top_communes: DashboardCommunes[];
}

export interface DashboardAges
{
    label: string;
    range: string;
    total: number;
    percentage: number;
}

export interface DashboardGenders
{
    label: string;
    total: number;
    percentage: number;
}

export interface DashboardCommunes
{
    commune: string;
    total: number;
    percentage: number;
}