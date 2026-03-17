import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);

  private Endpoint_Base = 'http://127.0.0.1:8000/api/';

  post<T>(path: string, body: any): Observable<T>
  {
    return this.http.post<T>(`${this.Endpoint_Base}${path}`, body);
  }
}
