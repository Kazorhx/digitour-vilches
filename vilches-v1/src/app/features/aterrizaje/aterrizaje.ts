import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-aterrizaje',
  standalone: true,
  imports: [CommonModule],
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
    { "titulo": "Disfruta de alimentos locales", "descripcion": "Disfruta de una gran variedad de alimentos locales, ricos y frescos. No te pierdas esta oportunidad.", "imagen": "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800" },
    { "titulo": "Conoce nuestros restoranes", "descripcion": "Visita los mejores restoranes de la zona y disfruta de sus deliciosos platos.", "imagen": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=800" },
    { "titulo": "Conoce nuestra montaña nevada", "descripcion": "Explora senderos con vistas impresionantes, ideal para fotografía y conexión con la naturaleza.", "imagen": "https://images.unsplash.com/photo-1476108621677-3c620901b5e7?q=80&w=800" }
  ];

  canjes = [
    { "titulo": "Utiliza tus puntos", "descripcion": "Canjea nuestos productos con tus puntos acumulados.", "imagen": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=400" },
    { "titulo": "Disfruta de los canjes", "descripcion": "Disfruta de los beneficios canjenado alimentos unicos y delisiosos de la zona.", "imagen": "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=400" },
    { "titulo": "Canjea tus productos", "descripcion": "Con los puntos acumulados puedes canjear productos de calidad.", "imagen": "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=400" }
  ];

  abrirRegistro() {
    console.log('Abriendo registro...');
  }
}
