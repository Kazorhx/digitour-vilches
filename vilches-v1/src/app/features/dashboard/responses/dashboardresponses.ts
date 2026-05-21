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

export interface ResponsesDashboardBusiness
{
    columns: ResponsesDashboardBusinessColumns[];
    rows: ResponsesDashboardBusinessRows[];
}

export interface ResponsesDashboardBusinessColumns
{
    key: string;
    label: string;
}

export interface ResponsesDashboardBusinessRows
{
    business_name: string;
    active_events: number;
    active_packs: number;
    active_promotions: number;
}

export interface ResponsesPointsAssignments
{
    columns: ResponsesPointsAssignmentsColumns[];
    rows: ResponsesPointsAssignmentsRows[];
}

export interface ResponsesPointsAssignmentsColumns
{
    key: string;
    label: string;
}

export interface ResponsesPointsAssignmentsRows
{
    business_name: string;
    movement_type: string;
    tourist_name: string;
    points: number;
}

// export interface DashboardResponseBase<T>
// {
//     success: boolean;
//     code: number;
//     status: string;
//     message: string;
//     data: T;
// }