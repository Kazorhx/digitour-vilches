import { Injectable, inject } from '@angular/core';
import { Api } from '../../../../core/services/api';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponsesBase } from '../../../../core/responses/responses-base';

@Injectable({
  providedIn: 'root'
})
export class MultimediaService {
  private api = inject(Api);

  /**
   * Obtiene el perfil público del negocio (incluye header_image_url y gallery_images)
   */
  getProfile(businessId: number): Observable<ResponsesBase<any>> {
    return this.api.get<ResponsesBase<any>>(`/businesses/${businessId}/public-profile`);
  }

  /**
   * Sube la imagen de portada (header) del negocio
   * Endpoint: POST /businesses/{id}/public-profile/images
   */
  uploadHeaderImage(businessId: number, file: File): Observable<ResponsesBase<any>> {
    const formData = new FormData();
    formData.append('header_image', file);
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/public-profile/images`, formData);
  }

  /**
   * Agrega una imagen a la galería del negocio
   * Endpoint: POST /businesses/{id}/public-profile/images
   */
  uploadGalleryImage(businessId: number, file: File): Observable<ResponsesBase<any>> {
    const formData = new FormData();
    formData.append('gallery_images[]', file);
    return this.api.post<ResponsesBase<any>>(`/businesses/${businessId}/public-profile/images`, formData);
  }

  /**
   * Elimina una imagen de la galería del negocio por su URL o nombre de archivo
   * Endpoint: DELETE /businesses/{id}/public-profile/images
   */
  deleteGalleryImage(businessId: number, imageUrl: string): Observable<ResponsesBase<any>> {
    const filename = imageUrl.substring(imageUrl.lastIndexOf('/') + 1);
    return this.api.delete<ResponsesBase<any>>(`/businesses/${businessId}/public-profile/images`, {
      type: 'gallery',
      filename: filename
    });
  }
}
