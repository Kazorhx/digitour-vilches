import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable, of } from 'rxjs';
import { ResponsesBase } from '../../../../core/responses/responses-base';

@Injectable({
  providedIn: 'root'
})
export class InfoNegocioService {
  private api = inject(Api);

  getInfoNegocio(businessId: number): Observable<ResponsesBase<any>> {
    // Cuando el endpoint real esté listo, descomentar esta línea:
    // return this.api.get<ResponsesBase<any>>(`/businesses/${businessId}`);
    return of({
      code: 200,
      success: true,
      message: 'Dummy Info Negocio loaded successfully',
      data: {
        nombre: 'Cabañas del Bosque Vilches',
        categoria: 'Alojamiento (Cabañas, Hostales, Camping)',
        slogan: 'Cabañas rodeadas de naturaleza en el corazón de Vilches',
        descripcion: 'Nuestras cabañas están ubicadas en un entorno natural único, rodeado de bosque nativo. Ofrecemos descanso, tranquilidad y una experiencia auténtica en la precordillera de la Región del Maule.',
        whatsapp: '+56 9 8765 4321',
        instagram: '@cabanasbosquevilches',
        horaApertura: '08:00',
        horaCierre: '20:00',
        atractivos: ['Wifi', 'Estacionamiento Privado', 'Zona de Parrillas', 'Piscina Natural']
      }
    });
  }

  updateInfoNegocio(businessId: number, data: any): Observable<ResponsesBase<any>> {
    // Cuando el endpoint real esté listo, descomentar esta línea:
    // return this.api.put<ResponsesBase<any>>(`/businesses/${businessId}`, data);
    return of({
      code: 200,
      success: true,
      message: 'Dummy Info Negocio updated successfully',
      data: data
    });
  }
}
