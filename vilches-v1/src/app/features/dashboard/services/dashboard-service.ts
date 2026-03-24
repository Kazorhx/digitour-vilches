import { Injectable, inject } from '@angular/core';
import { Api } from '../../../core/services/api';
import { Observable } from 'rxjs';
import { DashboardResponseBase, DashboardResponseAges, DashboardResponseGenders, DashboardResponseCommunes } from '../responses/dashboardresponses';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  
  private api = inject(Api);
  
  private Base_Path_Ages = 'tourists/ages';
  private Base_Path_Genders = 'tourists/gender';
  private Base_Path_Communes = 'tourists/commune';
  
  getAges(): Observable<DashboardResponseBase<DashboardResponseAges>>
  {
    return this.api.get<DashboardResponseBase<DashboardResponseAges>>(this.Base_Path_Ages);
  }

  getGenders(): Observable<DashboardResponseBase<DashboardResponseGenders>>
  {
    return this.api.get<DashboardResponseBase<DashboardResponseGenders>>(this.Base_Path_Genders);
  }

  getCommunes(): Observable<DashboardResponseBase<DashboardResponseCommunes>>
  {
    return this.api.get<DashboardResponseBase<DashboardResponseCommunes>>(this.Base_Path_Communes);
  }
}
