import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ResponsesBase } from '../../core/responses/responses-base';
import { ResponsesPublicBusinessProfile } from './responses/organizacion-responses';
import { ResponsesBanner } from './responses/banner-responses';
import { TouristRankingResponses } from './responses/tourist-ranking-responses';
import { SearchTouristRankingResponses } from './responses/tourist-ranking-responses';
import { map } from 'rxjs/operators';
import { PublicBusinessProfileMappers } from './mappers/organizacion-mappers';
import { BannerMappers } from './mappers/banner-mappers';
import { TouristRakingMappers } from './mappers/tourist-ranking-mappers';
import { PublicBusinessProfile } from './models/organizacion.model';
import { BannerModel } from './models/banner.model';
import { TouristRankingModel } from './models/tourist-ranking.model';
import { SearchTouristRankingModel } from './models/tourist-ranking.model';
import { Api } from '../../core/services/api';

@Injectable({
  providedIn: 'root'
})
export class OrganizacionService {
  private api = inject(Api);

  private Base_Path = '/businesses/profiles';
  private Base_Path_Banner = '/organizations';
  private Base_Path_Tourist_Ranking = '/tourists/ranks';

  constructor() { }

  getPresentation(orgId: number): Observable<any> {
    return this.api.get<any>(`/organizations/${orgId}/presentation`);
  }

  getPublicBusinessProfile(): Observable<ResponsesBase<PublicBusinessProfile[]>>
  {
    return this.api.get<ResponsesBase<ResponsesPublicBusinessProfile[]>>(`${this.Base_Path}`)
    .pipe(
      map(get_public_business_profile => ({
          ...get_public_business_profile, data: PublicBusinessProfileMappers.FromResponsesToModelPublicBusinessProfileIndex(get_public_business_profile.data)
        })
      )
    );
  }

  getBanner(): Observable<ResponsesBase<BannerModel>>
  {
    return this.api.get<ResponsesBase<ResponsesBanner>>(`${this.Base_Path_Banner}/1/home-items`)
    .pipe(
      map(get_banner => ({
          ...get_banner, data: BannerMappers.FromResponseToModelBanner(get_banner.data)
        })
      )
    );
  }
  
  getTouristRanking(): Observable<ResponsesBase<TouristRankingModel[]>>
  {
    return this.api.get<ResponsesBase<TouristRankingResponses[]>>(`${this.Base_Path_Tourist_Ranking}/by-rank`)
    .pipe(
      map(get_tourist_ranking => ({
          ...get_tourist_ranking, data: TouristRakingMappers.FromResponseToModelTouristRakingList(get_tourist_ranking.data)
        })
      )
    );
  }

  getTouristRankingDetail(model_search_tourist_ranking: SearchTouristRankingModel): Observable<ResponsesBase<SearchTouristRankingModel>>
  {
    const requets_search_tourist_ranking = TouristRakingMappers.FromModelToRequestTouristRankingDetails(model_search_tourist_ranking);
    
    return this.api.get<ResponsesBase<SearchTouristRankingResponses>>(`${this.Base_Path_Tourist_Ranking}/search-by-nickname?nickname=${requets_search_tourist_ranking.tourist_nickname}`)
    .pipe(
      map(get_search_tourist_ranking_details => ({
          ...get_search_tourist_ranking_details, data: TouristRakingMappers.FromResponseToModelTouristRankingDetails(get_search_tourist_ranking_details.data)
        })
      )
    );
  }

  // Simulación del Endpoint de Promociones
  getPromociones(): Observable<any[]> {
    const promociones = [
      { id: 1, titulo: '2x1 en Cabañas', categoria: 'Alojamiento', fecha: 'Todo el Mes', url_imagen: 'assets/images/page-img/cabins.png' },
      { id: 2, titulo: 'Menú Degustación', categoria: 'Gastronomía', fecha: 'Fines de semana', url_imagen: 'assets/images/page-img/gastronomia.png' },
      { id: 3, titulo: 'Descuento Miel', categoria: 'Souvenirs', fecha: 'Viernes', url_imagen: 'assets/images/page-img/artesanato.png' },
      { id: 4, titulo: 'Cabalgata Familiar', categoria: 'Aventura', fecha: 'Sábados', url_imagen: 'assets/images/page-img/cabalgata.png' },
      { id: 5, titulo: 'Tour Fotográfico', categoria: 'Actividades', fecha: '15 Mar', url_imagen: 'assets/images/page-img/noche_estrellas.png' },
      { id: 6, titulo: 'Senderismo Guiado', categoria: 'Aventura', fecha: 'Domingos', url_imagen: 'assets/images/page-img/trekking.png' }
    ];
    // .pipe(delay(500)) emula el tiempo de latencia de red al pedir 
    // estos JSONs a un Backend real
    return of(promociones).pipe(delay(500)); 
  }

  // Simulación del Endpoint de Panoramas (Versión Carrusel Pequeño)
  getPanoramasCarrusel(): Observable<any[]> {
    const panoramas = [
      { id: 1, titulo: 'Tours Guiados "El Peumo"', categoria: 'Actividades', url_imagen: 'assets/images/page-img/trekking.png' },
      { id: 2, titulo: 'Cabañas Los Troncos', categoria: 'Alojamiento', url_imagen: 'assets/images/page-img/cabins.png' },
      { id: 3, titulo: 'Restaurante El Mirador', categoria: 'Gastronomía', url_imagen: 'assets/images/page-img/gastronomia.png' },
      { id: 4, titulo: 'Cabalgata hacia Enladrillado', categoria: 'Actividades', url_imagen: 'assets/images/page-img/cabalgata.png' },
      { id: 5, titulo: 'Refugio del Llaima', categoria: 'Alojamiento', url_imagen: 'assets/images/page-img/cabins.png' },
      { id: 6, titulo: 'Cafetería Sendero Rojo', categoria: 'Gastronomía', url_imagen: 'assets/images/page-img/hero.png' }
    ];
    return of(panoramas).pipe(delay(500));
  }

  // Simulación del Endpoint de Panoramas
  getPanoramas(): Observable<any[]> {
    const panoramas = [
      { id: 1, nombre: 'Cabañas Los Troncos', descripcion: 'Hermosas cabañas equipadas en medio del bosque. Disfruta de la tranquilidad y la naturaleza con tu familia.', imagen_portada: 'assets/images/page-img/cabins.png', categoria: 'Alojamiento' },
      { id: 2, nombre: 'Restaurante El Mirador', descripcion: 'Comida típica chilena con la mejor vista de la reserva. Especialidad en pastel de choclo y empanadas.', imagen_portada: 'assets/images/page-img/gastronomia.png', categoria: 'Gastronomía' },
      { id: 3, nombre: 'Tours Guiados "El Peumo"', descripcion: 'Recorridos guiados por los senderos de la reserva. Observación de flora y fauna nativa.', imagen_portada: 'assets/images/page-img/trekking.png', categoria: 'Actividades' },
      { id: 4, nombre: 'Refugio del Llaima', descripcion: 'Acogedor refugio para aventureros. Desayunos campestres y conexión directa con rutas de alta montaña.', imagen_portada: 'assets/images/page-img/cabins.png', categoria: 'Alojamiento' },
      { id: 5, nombre: 'Cafetería Sendero Rojo', descripcion: 'El mejor café de especialidad y pastelería casera rodeado de un entorno de bosque nativo inigualable.', imagen_portada: 'assets/images/page-img/hero.png', categoria: 'Gastronomía' },
      { id: 6, nombre: 'Cabalgata hacia Enladrillado', descripcion: 'Paseo en caballo tradicional chileno pasando por la diversa geografía hasta la mítica explanada del Enladrillado.', imagen_portada: 'assets/images/page-img/cabalgata.png', categoria: 'Actividades' }
    ];
    return of(panoramas).pipe(delay(500));
  }
}
