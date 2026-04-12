import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Evento } from '../../core/models/evento.model';
import { Pack } from '../../core/models/pack.model';
// import { Api } from '../../core/services/api';  // ← Descomentar cuando llegue el backend

// ─────────────────────────────────────────────────────────────
// DATOS MOCK — Se reemplazan por llamadas reales al Api service
// cuando los endpoints estén disponibles.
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
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/avatars/02.png' },
      { nombre: 'Ana Morales', rol: 'Logística', avatar: 'assets/images/avatars/03.png' },
      { nombre: 'Luis Sánchez', rol: 'Artista Invitado', avatar: 'assets/images/avatars/04.png' },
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
      { nombre: 'Carla Vega', rol: 'Chef Principal', avatar: 'assets/images/avatars/05.png' },
      { nombre: 'Rodrigo Pinto', rol: 'Sommelier', avatar: 'assets/images/avatars/06.png' },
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
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/avatars/02.png' },
      { nombre: 'Tomás Ramos', rol: 'Primeros Auxilios', avatar: 'assets/images/avatars/04.png' },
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
      { nombre: 'Ana Morales', rol: 'Anfitriona', avatar: 'assets/images/avatars/03.png' },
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
      { nombre: 'Sofía Herrera', rol: 'Astrónoma Aficionada', avatar: 'assets/images/avatars/05.png' },
      { nombre: 'Matías Castro', rol: 'Barista', avatar: 'assets/images/avatars/06.png' },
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
      { nombre: 'Pedro Fuentes', rol: 'Jinete Guía', avatar: 'assets/images/avatars/02.png' },
      { nombre: 'Valentina Soto', rol: 'Guía Histórica', avatar: 'assets/images/avatars/03.png' },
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
      { nombre: 'Pedro Fuentes', rol: 'Guía Principal', avatar: 'assets/images/avatars/02.png' },
      { nombre: 'Ana Morales', rol: 'Hospedaje', avatar: 'assets/images/avatars/03.png' },
      { nombre: 'Carla Vega', rol: 'Gastronomía', avatar: 'assets/images/avatars/05.png' },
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
      instagram: 'https://instagram.com', whatsapp: 'https://wa.me/56912345678',
    },
    colaboradores: [
      { nombre: 'Ana Morales', rol: 'Anfitriona', avatar: 'assets/images/avatars/03.png' },
      { nombre: 'Tomás Ramos', rol: 'Monitor Bicicletas', avatar: 'assets/images/avatars/04.png' },
    ],
  },
];

// ─────────────────────────────────────────────────────────────

@Injectable({
  providedIn: 'root',
})
export class DetalleTuristaService {

  // private api = inject(Api);  // ← Descomentar cuando llegue el backend

  // ── EVENTOS ──────────────────────────────────────────────────

  /**
   * Obtiene el detalle de un evento por ID.
   *
   * TODO (backend): Reemplazar el cuerpo por:
   *   return this.api.get<Evento>(`eventos/${id}`);
   */
  getEvento(id: number): Observable<Evento> {
    const evento = MOCK_EVENTOS.find(e => e.id === id) ?? MOCK_EVENTOS[0];
    return of(evento).pipe(delay(300));
  }

  // ── PACKS ────────────────────────────────────────────────────

  /**
   * Obtiene el detalle de un pack turístico por ID.
   *
   * TODO (backend): Reemplazar el cuerpo por:
   *   return this.api.get<Pack>(`packs/${id}`);
   */
  getPack(id: number): Observable<Pack> {
    const pack = MOCK_PACKS.find(p => p.id === id) ?? MOCK_PACKS[0];
    return of(pack).pipe(delay(300));
  }
}
