import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-socios',
  standalone: true,
  imports: [CommonModule, Breadcrumbs, RouterLink, RouterOutlet],
  templateUrl: './socios.html',
  styleUrl: './socios.css',
})
export class Socios implements OnInit {
  listaSocios: any[] = [];

  // Categorías fijas solicitadas
  categorias: string[] = [
    'Todos',
    'Hostales',
    'Refugios',
    'Cabañas',
    'Centros de turismo',
    'Operadores turísticos',
    'Guías',
    'Servicios de alimentación',
    'Viñedos'
  ];

  categoriaSeleccionada: string = this.categorias[0]

  private http = inject(HttpClient);

  constructor() { }

  ngOnInit() {
    this.http.get<any[]>('assets/data/socios3.json').subscribe(res => {
      this.listaSocios = res || [];
    });
  }

  seleccionarCategoria(cat: string) {
    this.categoriaSeleccionada = cat;
  }

  sociosPorCategoria(categoria: string): any[] {
    if (categoria === 'Todos') {
      return this.listaSocios;
    }
    return this.listaSocios.filter(socio => socio.categoria === categoria);
  }
}