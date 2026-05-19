import { MetricsDashboard } from "../models/dashboard.model";
import { MetricsDashboardResponse } from "../responses/dashboardresponses";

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
}