import { MetricsDashboard, DashboardBusiness, PointsAssignments } from "../models/dashboard.model";
import { MetricsDashboardResponse, ResponsesDashboardBusiness, ResponsesPointsAssignments } from "../responses/dashboardresponses";

export class DashboardMetricsMapper
{
    static FromResponseToModelDashboardMetrics(response_metrics_dashboard: MetricsDashboardResponse): MetricsDashboard
    {
        return {
            age_distribution: response_metrics_dashboard.age_distribution,
            gender_distribution: response_metrics_dashboard.gender_distribution,
            top_communes: response_metrics_dashboard.top_communes,
        };
    }

    static FromResponseToModelDashboardBusiness(response_business_dashboard: ResponsesDashboardBusiness): DashboardBusiness
    {
        return {
            columns: response_business_dashboard.columns,
            rows: response_business_dashboard.rows,
        };
    }

    static FromResponseToModelPointsAssignments(response_points_assignments: ResponsesPointsAssignments): PointsAssignments
    {
        return {
            columns: response_points_assignments.columns,
            rows: response_points_assignments.rows,
        };
    }
}