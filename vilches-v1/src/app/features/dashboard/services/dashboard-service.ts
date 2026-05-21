import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { MetricsDashboard, DashboardBusiness, PointsAssignments } from '../models/dashboard.model';
import { DashboardMetricsMapper } from '../mappers/dashboard-mappers';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { MetricsDashboardResponse, ResponsesDashboardBusiness, ResponsesPointsAssignments } from '../responses/dashboardresponses';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  
  private api = inject(Api);
  
  private Base_Path = '/zone-admin/dashboard';
  // private Base_Path_Ages = 'tourists/ages';
  // private Base_Path_Genders = 'tourists/gender';
  // private Base_Path_Communes = 'tourists/commune';
  
  getDashboardMetrics(): Observable<ResponsesBase<MetricsDashboard>>
  {
    return this.api.get<ResponsesBase<MetricsDashboardResponse>>(`${this.Base_Path}/metrics`)
    .pipe(
      map(get_dashboard_metrics => ({
          ...get_dashboard_metrics, data: DashboardMetricsMapper.FromResponseToModelDashboardMetrics(get_dashboard_metrics.data)
        })
      )
    );
  }

  getDashboardBusiness(): Observable<ResponsesBase<DashboardBusiness>>
  {
    return this.api.get<ResponsesBase<ResponsesDashboardBusiness>>(`${this.Base_Path}/business-activity`)
    .pipe(
      map(get_dashboard_business => ({
          ...get_dashboard_business, data: DashboardMetricsMapper.FromResponseToModelDashboardBusiness(get_dashboard_business.data)
        })
      )
    );
  }

  getPointAssignments(): Observable<ResponsesBase<PointsAssignments>>
  {
    return this.api.get<ResponsesBase<ResponsesPointsAssignments>>(`${this.Base_Path}/point-assignments`)
    .pipe(
      map(get_points_assignments => ({
          ...get_points_assignments, data: DashboardMetricsMapper.FromResponseToModelPointsAssignments(get_points_assignments.data)
        })
      )
    )
  }
}
