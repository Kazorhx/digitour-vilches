import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { Logger } from './logger';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);
  private readonly logger = inject(Logger);

  private Endpoint_Base = environment.URL_Base; // ENDPOINT FALSO: http://192.168.1.12:8003/api/api.vilches.cl/

  post<T>(path: string, body: any): Observable<T>
  {
    return this.http.post<T>(`${this.Endpoint_Base}${path}`, body);
  }

  get<T>(path: string): Observable<T>
  {
    return this.http.get<T>(`${this.Endpoint_Base}${path}`);
  }

  put<T>(path: string, body: any): Observable<T>
  {
    return this.http.put<T>(`${this.Endpoint_Base}${path}`, body);
  }

  patch<T>(path: string, body: any): Observable<T>
  {
    return this.http.patch<T>(`${this.Endpoint_Base}${path}`, body);
  }

  delete<T>(path: string, body?: any): Observable<T>
  {
    return this.http.delete<T>(`${this.Endpoint_Base}${path}`, {
      body,
      headers: body ? { 'Content-Type': 'application/json' } : undefined
    });
  }

  private formatErrors = (err: any, path: string) => {
    this.logger.error(`Falló la petición HTTP a ${path}`, err);

    // Extraemos el mensaje dependiendo de cómo lo envíe el backend
    const apiMessage = err?.error?.error_description || err?.error?.message || err?.error?.msg;

    return throwError(() => new Error(apiMessage || 'Error de conexión con el servidor'));
  }
}
