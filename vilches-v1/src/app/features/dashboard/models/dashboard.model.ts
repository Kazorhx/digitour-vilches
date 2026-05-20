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

export interface DashboardBusiness
{
    columns: DashboardBusinessColumns[];
    rows: DashboardBusinessRows[];
}

export interface DashboardBusinessColumns
{
    key: string;
    label: string;
}

export interface DashboardBusinessRows
{
    business_name: string;
    active_events: number;
    active_packs: number;
    active_promotions: number;
}