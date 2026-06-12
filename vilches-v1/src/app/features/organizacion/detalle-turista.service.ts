import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, delay, map, mergeMap } from 'rxjs/operators';
import { Evento } from '../../core/models/evento.model';
import { Pack } from '../../core/models/pack.model';
import { Api } from '../../core/services/api';
import { ResponsesBase } from '../../core/responses/responses-base';
import { ResponseEventoDetail } from '../admin-negocio/eventos-negocio/responses/eventos.response';
import { ResponsePackDetail } from '../admin-negocio/packs-negocio/responses/packs.response';

// ─────────────────────────────────────────────────────────────
// DATOS MOCK — Se usan como fallback si la API falla o no existe
// ─────────────────────────────────────────────────────────────

const MOCK_EVENTOS: Evento[] = [
  {
    id: 1,
    nombre: 'Noche de Guitarras en el Bosque',
    descripcion: 'Una velada mágica bajo las estrellas rodeada de bosque nativo. Artistas locales de la Región del Maule tocarán música folclórica y popular chilena en un escenario único. Habrá fogón, kuchen casero y bebidas calientes para todos los asistentes.',
    fecha: '15 Abr 2026', hora: '20:00 hrs',
    ubicacion: 'Anfiteatro Natural Vilches, San Clemente',
    imagen_portada: 'assets/images/page-img/hero.png',
    cupo_total: 80, cupo_disponible: 24, puntos: 50,
    categoria: 'Cultura',
    tags: ['música', 'fogón', 'familia', 'naturaleza', 'folclore'],
    incluye: ['Entrada al evento', 'Fogón nocturno', 'Bebidas calientes', 'Kuchen artesanal', '+50 puntos DigiTour'],
    organizador: {
      nombre: 'Cabañas del Bosque Vilches',
      avatar: 'assets/images/page-img/cabins.png',
      descripcion: 'Emprendimiento local comprometido con el turismo sustentable del Maule.',
      instagram: 'https://instagram.com', facebook: 'https://facebook.com', whatsapp: 'https://wa.me/56912345678',
    },
    colaboradores: [
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/user/02.jpg' },
      { nombre: 'Ana Morales', rol: 'Logística', avatar: 'assets/images/user/03.jpg' },
      { nombre: 'Luis Sánchez', rol: 'Artista Invitado', avatar: 'assets/images/user/04.jpg' },
    ],
  },
  {
    id: 2,
    nombre: 'Menú Degustación El Mirador',
    descripcion: 'Una experiencia gastronómica única con los mejores sabores del Maule. El Restaurante El Mirador presenta un menú de degustación de 5 tiempos con productos de temporada y vista al volcán. Cupos muy limitados.',
    fecha: '19 Abr 2026', hora: '13:00 hrs',
    ubicacion: 'Restaurante El Mirador, Vilches Alto',
    imagen_portada: 'assets/images/page-img/gastronomia.png',
    cupo_total: 30, cupo_disponible: 8, puntos: 40,
    categoria: 'Gastronomía',
    tags: ['gastronomía', 'degustación', 'maule', 'vino', 'vista panorámica'],
    incluye: ['Menú de 5 tiempos', 'Maridaje de vino', 'Mesa con vista al volcán', '+40 puntos DigiTour'],
    organizador: {
      nombre: 'Restaurante El Mirador',
      avatar: 'assets/images/page-img/gastronomia.png',
      descripcion: 'Cocina chilena de autor con los mejores ingredientes de la zona.',
      instagram: 'https://instagram.com', whatsapp: 'https://wa.me/56911111111',
    },
    colaboradores: [
      { nombre: 'Carla Vega', rol: 'Chef Principal', avatar: 'assets/images/user/05.jpg' },
      { nombre: 'Rodrigo Pinto', rol: 'Sommelier', avatar: 'assets/images/user/06.jpg' },
    ],
  },
  {
    id: 3,
    nombre: 'Trekking Guiado "El Peumo"',
    descripcion: 'Recorrido guiado por los senderos más icónicos de la Reserva Nacional Vilches. Observación de flora y fauna nativa, con paradas técnicas en miradores y zonas de descanso. Apto para toda la familia. Duración aproximada 4 horas.',
    fecha: '22 Abr 2026', hora: '09:00 hrs',
    ubicacion: 'Reserva Nacional Vilches, Sendero El Peumo',
    imagen_portada: 'assets/images/page-img/trekking.png',
    cupo_total: 20, cupo_disponible: 12, puntos: 60,
    categoria: 'Actividades',
    tags: ['trekking', 'naturaleza', 'sendero', 'fauna nativa', 'aventura'],
    incluye: ['Guía certificado bilingüe', 'Bastones de trekking', 'Snack energético', '+60 puntos DigiTour'],
    organizador: {
      nombre: 'Tours Guiados Vilches',
      avatar: 'assets/images/page-img/trekking.png',
      descripcion: 'Especialistas en turismo de aventura y naturaleza en la Región del Maule.',
      instagram: 'https://instagram.com', facebook: 'https://facebook.com', whatsapp: 'https://wa.me/56922222222',
    },
    colaboradores: [
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/user/02.jpg' },
      { nombre: 'Tomás Ramos', rol: 'Primeros Auxilios', avatar: 'assets/images/user/04.jpg' },
    ],
  },
  {
    id: 4,
    nombre: 'Desayuno Campestre en el Refugio',
    descripcion: 'Despierta entre montañas con un desayuno campestre en el Refugio del Llaima. Pan amasado al horno, mermeladas artesanales, café de grano y huevos de campo. Una experiencia para empezar el día conectado a la naturaleza.',
    fecha: '26 Abr 2026', hora: '08:30 hrs',
    ubicacion: 'Refugio del Llaima, Vilches Alto',
    imagen_portada: 'assets/images/page-img/cabins.png',
    cupo_total: 15, cupo_disponible: 6, puntos: 30,
    categoria: 'Alojamiento',
    tags: ['desayuno', 'refugio', 'montaña', 'artesanal', 'relax'],
    incluye: ['Desayuno completo para 2', 'Pan amasado artesanal', 'Mermeladas y miel local', '+30 puntos DigiTour'],
    organizador: {
      nombre: 'Refugio del Llaima',
      avatar: 'assets/images/page-img/cabins.png',
      descripcion: 'Acogedor refugio de montaña para aventureros y familias.',
      instagram: 'https://instagram.com', whatsapp: 'https://wa.me/56933333333',
    },
    colaboradores: [
      { nombre: 'Ana Morales', rol: 'Anfitriona', avatar: 'assets/images/user/03.jpg' },
    ],
  },
  {
    id: 5,
    nombre: 'Noche de Estrellas — Café Sendero Rojo',
    descripcion: 'Una noche mágica en Vilches para observar el cielo del hemisferio sur con telescopios profesionales. La Cafetería Sendero Rojo prepara bebidas calientes y su famoso kuchen de frambuesa para acompañar la experiencia. Actividad apta para todas las edades.',
    fecha: '30 Abr 2026', hora: '21:30 hrs',
    ubicacion: 'Cafetería Sendero Rojo, Vilches',
    imagen_portada: 'assets/images/page-img/hero.png',
    cupo_total: 25, cupo_disponible: 15, puntos: 45,
    categoria: 'Actividades',
    tags: ['astronomía', 'estrellas', 'noche', 'café', 'familia'],
    incluye: ['Acceso a telescopios', 'Guía astronómico', 'Bebida caliente + kuchen', '+45 puntos DigiTour'],
    organizador: {
      nombre: 'Cafetería Sendero Rojo',
      avatar: 'assets/images/page-img/hero.png',
      descripcion: 'El mejor café de especialidad rodeado de bosque nativo en Vilches.',
      instagram: 'https://instagram.com', facebook: 'https://facebook.com',
    },
    colaboradores: [
      { nombre: 'Sofía Herrera', rol: 'Astrónoma Aficionada', avatar: 'assets/images/user/05.jpg' },
      { nombre: 'Matías Castro', rol: 'Barista', avatar: 'assets/images/user/06.jpg' },
    ],
  },
  {
    id: 6,
    nombre: 'Cabalgata Histórica al Enladrillado',
    descripcion: 'Sube a caballo por la ruta histórica hasta la mítica explanada del Enladrillado, formación volcánica de fama mundial. Los guías relatan la historia geológica y cultural del lugar mientras los caballos criollos avanzan por senderos únicos con vista al volcán Quizapú.',
    fecha: '03 May 2026', hora: '10:00 hrs',
    ubicacion: 'Punto de encuentro: Entrada Vilches Alto',
    imagen_portada: 'assets/images/page-img/cabalgata.png',
    cupo_total: 12, cupo_disponible: 5, puntos: 70,
    categoria: 'Actividades',
    tags: ['cabalgata', 'enladrillado', 'historia', 'volcán', 'aventura'],
    incluye: ['Caballo criollo asignado', 'Guía histórico-cultural', 'Casco de seguridad', 'Almuerzo en ruta', '+70 puntos DigiTour'],
    organizador: {
      nombre: 'Cabalgatas Vilches',
      avatar: 'assets/images/page-img/cabalgata.png',
      descripcion: 'Tradición ecuestre de la familia Fuentes desde hace más de 20 años.',
      instagram: 'https://instagram.com', facebook: 'https://facebook.com', whatsapp: 'https://wa.me/56944444444',
    },
    colaboradores: [
      { nombre: 'Pedro Fuentes', rol: 'Jinete Guía', avatar: 'assets/images/user/02.jpg' },
      { nombre: 'Valentina Soto', rol: 'Guía Histórica', avatar: 'assets/images/user/03.jpg' },
    ],
  },
];

const MOCK_PACKS: Pack[] = [
  {
    id: 1,
    nombre: 'Pack Aventura Vilches',
    descripcion: 'El pack definitivo para quienes quieren vivir Vilches en profundidad. Incluye dos noches en cabaña equipada en pleno bosque nativo, trekking guiado por senderos certificados, fogón nocturno, desayuno campestre y acceso preferencial a actividades locales. Ideal para parejas, familias y grupos.',
    precio: 89900, duracion: '3 días / 2 noches',
    imagen_portada: 'assets/images/page-img/trekking.png',
    categoria: 'Pack Premium',
    tags: ['aventura', 'naturaleza', 'cabaña', 'trekking', 'familia'],
    incluye: ['2 noches en cabaña equipada', 'Trekking guiado certificado', 'Fogón nocturno + kuchen', 'Desayuno campestre', 'Guía bilingüe (ES/EN)', '+100 puntos DigiTour'],
    organizador: {
      nombre: 'Cabañas del Bosque Vilches',
      avatar: 'assets/images/page-img/cabins.png',
      descripcion: 'Emprendimiento local comprometido con el turismo sustentable del Maule.',
      instagram: 'https://instagram.com', facebook: 'https://facebook.com', whatsapp: 'https://wa.me/56912345678',
    },
    colaboradores: [
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/user/02.jpg' },
      { nombre: 'Ana Morales', rol: 'Hospedaje', avatar: 'assets/images/user/03.jpg' },
      { nombre: 'Carla Vega', rol: 'Gastronomía', avatar: 'assets/images/user/05.jpg' },
    ],
  },
  {
    id: 2,
    nombre: 'Escapada Fin de Semana',
    descripcion: 'El plan perfecto para una escapada de dos días. Una noche en cabaña con todas las comodidades, paseo en bicicleta por senderos de montaña y picnic a orillas del río. Perfecto para parejas o amigos que quieren desconectarse sin complicaciones.',
    precio: 54500, duracion: '2 días / 1 noche',
    imagen_portada: 'assets/images/page-img/cabins.png',
    categoria: 'Pack Estándar',
    tags: ['fin de semana', 'bicicleta', 'picnic', 'pareja', 'descanso'],
    incluye: ['1 noche en cabaña', 'Bicicletas por 4 horas', 'Picnic a orillas del río', 'Desayuno incluido', '+60 puntos DigiTour'],
    organizador: {
      nombre: 'Cabañas del Bosque Vilches',
      avatar: 'assets/images/page-img/cabins.png',
      descripcion: 'Emprendimiento local comprometido con el turismo sustentable del Maule.',
      instagram: 'https://instagram.com',
    },
    colaboradores: [
      { nombre: 'Ana Morales', rol: 'Anfitriona', avatar: 'assets/images/user/03.jpg' },
      { nombre: 'Tomás Ramos', rol: 'Monitor Bicicletas', avatar: 'assets/images/user/04.jpg' },
    ],
  },
];

@Injectable({
  providedIn: 'root',
})
export class DetalleTuristaService {

  private api = inject(Api);

  // ── EVENTOS ──────────────────────────────────────────────────

  /**
   * Obtiene el detalle de un evento por ID.
   * Si falla, recurre al fallback local de MOCK_EVENTOS.
   */
  getEvento(id: number, businessId = 1): Observable<Evento> {
    return this.api.get<ResponsesBase<ResponseEventoDetail>>(`/businesses/${businessId}/events/${id}`).pipe(
      mergeMap(res => {
        if (!res || !res.success || !res.data) {
          throw new Error('Respuesta de evento inválida');
        }
        const eventDetail = res.data;
        // Obtenemos los turistas registrados para calcular el cupo ocupado/disponible real
        return this.api.get<any>(`/businesses/${businessId}/events/${id}/registered-tourists`).pipe(
          map(touristsRes => {
            const data = touristsRes?.data || touristsRes;
            const rows = data?.rows || (Array.isArray(data) ? data : []);
            return this.mapResponseToEvento(eventDetail, rows.length);
          }),
          catchError(() => {
            // Si falla la consulta de registrados, asumimos 0 ocupados y continuamos
            return of(this.mapResponseToEvento(eventDetail, 0));
          })
        );
      }),
      catchError(err => {
        console.warn(`[DetalleTuristaService] Fallback a evento mock para id ${id} (businessId: ${businessId}) debido a:`, err);
        const fallback = MOCK_EVENTOS.find(e => e.id === id) ?? MOCK_EVENTOS[0];
        return of(fallback);
      })
    );
  }

  // ── PACKS ────────────────────────────────────────────────────

  /**
   * Obtiene el detalle de un pack por ID.
   * Si falla, recurre al fallback local de MOCK_PACKS.
   */
  getPack(id: number, businessId = 1): Observable<Pack> {
    return this.api.get<ResponsesBase<ResponsePackDetail>>(`/businesses/${businessId}/packs/${id}`).pipe(
      map(res => {
        if (!res || !res.success || !res.data) {
          throw new Error('Respuesta de pack inválida');
        }
        return this.mapResponseToPack(res.data);
      }),
      catchError(err => {
        console.warn(`[DetalleTuristaService] Fallback a pack mock para id ${id} (businessId: ${businessId}) debido a:`, err);
        const fallback = MOCK_PACKS.find(p => p.id === id) ?? MOCK_PACKS[0];
        return of(fallback);
      })
    );
  }

  getBusiness(businessId: number): Observable<any> {
    return this.api.get<any>(`/businesses/${businessId}/public-profile`).pipe(
      map(res => {
        if (!res || !res.success || !res.data) {
          throw new Error('Respuesta de negocio inválida');
        }
        const data = res.data;
        const profile = data.profile || data;
        return {
          id: data.id,
          organization: data.organization || profile.title || 'Negocio Local',
          category: data.category || '',
          status: data.status !== undefined ? data.status : true,
          profile: {
            title: profile.title || 'Negocio Local',
            header: profile.header || 'Disfruta de Vilches',
            text_1: profile.text_1 || '',
            text_2: profile.text_2 || null,
            text_3: profile.text_3 || null,
            contact_details: profile.contact_details || '',
            social_media: profile.social_media || '',
            header_image_url: profile.header_image_url || profile.header_image || 'assets/images/page-img/cabins.png',
            gallery_images: profile.gallery_images || profile.gallery || [],
            slug: profile.slug || ''
          }
        };
      }),
      catchError(err => {
        console.warn(`[DetalleTuristaService] Fallback a negocio mock para id ${businessId} debido a:`, err);
        return of({
          id: businessId,
          organization: 'Cabañas del Bosque Vilches',
          category: 'Alojamiento',
          status: true,
          profile: {
            title: 'Cabañas del Bosque Vilches',
            header: 'Emprendimiento local comprometido con el turismo sustentable del Maule.',
            text_1: 'Cabañas totalmente equipadas inmersas en el bosque nativo de Vilches.',
            contact_details: '',
            social_media: '',
            header_image_url: 'assets/images/page-img/cabins.png',
            gallery_images: [],
            slug: 'cabanas-del-bosque-vilches'
          }
        });
      })
    );
  }

  // ── HELPER DE MAPPING: EVENTOS ───────────────────────────────

  private mapResponseToEvento(res: ResponseEventoDetail, occupiedCount: number): Evento {
    const titleMatch = res.title ? res.title.toLowerCase() : '';
    const fallback = MOCK_EVENTOS.find(e => e.id === res.id || (e.nombre && titleMatch && e.nombre.toLowerCase().includes(titleMatch))) ?? MOCK_EVENTOS[0];

    // Mapear cupo_total (capacity)
    let cupo_total: number | null = null;
    if ((res as any).capacity !== undefined && (res as any).capacity !== null) {
      cupo_total = (res as any).capacity;
    } else if (res.text_2 && res.text_2.includes('Cupo: ')) {
      const val = Number(res.text_2.replace('Cupo: ', ''));
      if (!isNaN(val)) cupo_total = val;
    } else if (res.text_2 === null || res.text_2 === undefined || res.text_2.trim() === '') {
      cupo_total = null; // Unlimited
    } else {
      cupo_total = fallback.cupo_total || 80;
    }

    // Mapear puntos (reward_points)
    let puntos = fallback.puntos || 50;
    if ((res as any).reward_points !== undefined && (res as any).reward_points !== null) {
      puntos = Number((res as any).reward_points);
    } else if (res.text_3) {
      const parsedPuntos = parseInt(res.text_3.replace('Puntos: ', ''), 10);
      if (!isNaN(parsedPuntos)) {
        puntos = parsedPuntos;
      }
    }

    const dateObj = this.parseDate(res.event_datetime);

    const eventoMapped: Evento = {
      id: res.id,
      nombre: res.title,
      eslogan: res.header || '',
      descripcion: res.text_1 || '',
      fecha: this.formatFecha(dateObj),
      hora: this.formatHora(dateObj),
      ubicacion: res.text_2 && !res.text_2.startsWith('Cupo: ') ? res.text_2 : (fallback.ubicacion || 'Vilches, San Clemente'),
      imagen_portada: (res as any).main_image_url || res.main_image || fallback.imagen_portada,
      cupo_total: cupo_total,
      cupo_disponible: cupo_total !== null ? Math.max(0, cupo_total - occupiedCount) : null,
      puntos: puntos,
      categoria: fallback.categoria || 'Actividades',
      tags: fallback.tags || [],
      incluye: fallback.incluye || [],
      organizador: fallback.organizador,
      colaboradores: fallback.colaboradores || [],
    };

    console.log('🎉 [DetalleTuristaService] Evento cargado con ÉXITO desde la API del backend:', eventoMapped);
    return eventoMapped;
  }

  // ── HELPER DE MAPPING: PACKS ─────────────────────────────────

  private mapResponseToPack(res: ResponsePackDetail): Pack {
    const titleMatch = res.title ? res.title.toLowerCase() : '';
    const fallback = MOCK_PACKS.find(p => p.id === res.id || (p.nombre && titleMatch && p.nombre.toLowerCase().includes(titleMatch))) ?? MOCK_PACKS[0];

    const packMapped: Pack = {
      id: res.id,
      nombre: res.title,
      eslogan: res.header || '',
      descripcion: res.text_1 || '',
      precio: fallback.precio, // Precio y duración fijos de fallback o genéricos
      duracion: fallback.duracion,
      ubicacion: res.text_2 || fallback.ubicacion || 'Vilches, San Clemente',
      texto_generico: res.text_3 || fallback.texto_generico || 'Condiciones generales de reserva enviadas por el negocio.',
      imagen_portada: res.main_image || res.main_image_url || fallback.imagen_portada,
      categoria: fallback.categoria || 'Pack',
      tags: fallback.tags || [],
      incluye: fallback.incluye || [],
      organizador: fallback.organizador,
      colaboradores: fallback.colaboradores || [],
    };

    console.log('🎉 [DetalleTuristaService] Pack cargado con ÉXITO desde la API del backend:', packMapped);
    return packMapped;
  }

  // ── HELPERS AUXILIARES DE FECHAS ─────────────────────────────

  private parseDate(dateStr: string | null | undefined): Date {
    if (!dateStr) return new Date();

    const parts = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/);
    if (parts) {
      const day = parseInt(parts[1], 10);
      const month = parseInt(parts[2], 10) - 1;
      const year = parseInt(parts[3], 10);
      const hours = parseInt(parts[4], 10);
      const minutes = parseInt(parts[5], 10);
      const seconds = parseInt(parts[6], 10);
      return new Date(year, month, day, hours, minutes, seconds);
    }

    const normalized = dateStr.replace(' ', 'T');
    const parsed = new Date(normalized);
    if (!isNaN(parsed.getTime())) return parsed;

    const direct = new Date(dateStr);
    if (!isNaN(direct.getTime())) return direct;

    return new Date();
  }

  private formatFecha(date: Date): string {
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  private formatHora(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes} hrs`;
  }
}
