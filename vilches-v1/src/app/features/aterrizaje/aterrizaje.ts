import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-aterrizaje',
  standalone: true,
  imports: [ CommonModule],
  templateUrl: './aterrizaje.html',
  styleUrl: './aterrizaje.css',
})
export class Aterrizaje {

topHistorico = [
    { usuario: '@Legendary', puntos: '85k', rank: 1 },
    { usuario: '@MasterKey', puntos: '72k', rank: 2 },
    { usuario: '@PixelDev', puntos: '64k', rank: 3 }
  ];

  topAnual = [
    { usuario: '@Racer24', puntos: '12k', rank: 1 },
    { usuario: '@SunSet', puntos: '9.5k', rank: 2 },
    { usuario: '@EcoLife', puntos: '8.2k', rank: 3 }
  ];

  eventos = [
    { "titulo": "Degustación Nocturna", "descripcion": "Cata guiada por sommelier profesional.", "imagen": "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800" },
    { "titulo": "Cena de Luna Llena", "descripcion": "Experiencia gastronómica bajo las estrellas.", "imagen": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=800" },
    { "titulo": "Feria de Artesanos", "descripcion": "Exposición de productos locales de la precordillera.", "imagen": "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?q=80&w=800" },
    { "titulo": "Música al Aire Libre", "descripcion": "Jazz en vivo todos los sábados de marzo.", "imagen": "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800" },
    {"titulo": "Fogata Temática", "descripcion": "Relatos y leyendas de Vilches junto al fuego.", "imagen": "https://images.unsplash.com/photo-1476108621677-3c620901b5e7?q=80&w=800" }
  ];

  canjes = [
    { "titulo": "Copa de Vino", "descripcion": "Reserva de la casa, cepa a elección.", "imagen": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=400", "puntos": 200 },
    { "titulo": "Postre Artesanal", "descripcion": "Mousse de castañas recolectadas en Vilches.", "imagen": "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400", "puntos": 350 },
    { "titulo": "Tabla Picoteo", "descripcion": "Selección de quesos y frutos secos para dos.", "imagen": "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=400", "puntos": 800 },
    { "titulo": "Café de Grano", "descripcion": "Café tostado localmente servido con galletas caseras.", "imagen": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400", "puntos": 150 },
    { "titulo": "Jugo Natural", "descripcion": "Frutas de la estación recién exprimidas.", "imagen": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=400", "puntos": 180 },
    { "titulo": "Empanada de Horno", "descripcion": "Clásica empanada de pino cocida en horno de leña.", "imagen": "https://images.unsplash.com/photo-1628510118714-d2124aea4b8a?q=80&w=400", "puntos": 400 }
  ];

  abrirRegistro() {
    console.log('Abriendo registro...');
  }
}
