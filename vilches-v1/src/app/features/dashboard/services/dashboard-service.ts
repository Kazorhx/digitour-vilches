import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { MetricsDashboard } from '../models/dashboard.model';
import { DashboardMetricsMapper } from '../mappers/dashboard-mappers';
import { ResponsesBase } from '../../../core/responses/responses-base';
import { MetricsDashboardResponse } from '../responses/dashboardresponses';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  
  private api = inject(Api);
  
  private Base_Path = '/zone-admin/dashboard/metrics';
  // private Base_Path_Ages = 'tourists/ages';
  // private Base_Path_Genders = 'tourists/gender';
  // private Base_Path_Communes = 'tourists/commune';
  
  getDashboardMetrics(): Observable<ResponsesBase<MetricsDashboard>>
  {
    return this.api.get<ResponsesBase<MetricsDashboardResponse>>(this.Base_Path)
    .pipe(
      map(get_dashboard_metrics => ({
          ...get_dashboard_metrics, data: DashboardMetricsMapper.FromResponseToModelDashboardMetrics(get_dashboard_metrics.data)
        })
      )
    );
  }
}
