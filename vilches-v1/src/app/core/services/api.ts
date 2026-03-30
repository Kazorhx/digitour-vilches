import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);

  private Endpoint_Base = 'http://192.168.1.12:8003/api/api.vilches.cl/';

  post<T>(path: string, body: any): Observable<T>
  {
    return this.http.post<T>(`${this.Endpoint_Base}${path}`, body);
  }

  get<T>(path: string): Observable<T>
  {
    return this.http.get<T>(`${this.Endpoint_Base}${path}`);
  }
  
  poost<T>(path: string, body: any): Observable<T>
  {
    return this.http.post<T>(`${this.Endpoint_Base}${path}`, body);
  }

  put<T>(path: string, body: any): Observable<T>
  {
    return this.http.put<T>(`${this.Endpoint_Base}${path}`, body);
  }

  delete<T>(path: string): Observable<T>
  {
    return this.http.delete<T>(`${this.Endpoint_Base}${path}`);
  }
}
