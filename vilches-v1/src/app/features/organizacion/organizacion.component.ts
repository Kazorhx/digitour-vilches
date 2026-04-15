import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrganizacionService } from './organizacion.service';
import { BannerComponent } from './components/banner/banner';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-organizacion',
  standalone: true,
  imports: [CommonModule, RouterLink, BannerComponent, Breadcrumbs],
  templateUrl: './organizacion.component.html',
  styleUrls: ['./organizacion.component.css']
})
export class OrganizacionComponent implements OnInit {

  listaPromociones: any[] = [];
  listaPanoramasCarrusel: any[] = [];
  
  listaPanoramas: any[] = [];
  categorias: string[] = ['Todos', 'Alojamiento', 'Gastronomía', 'Actividades'];
  categoriaSeleccionada: string = 'Todos';

  constructor(private organizacionService: OrganizacionService) { }

  ngOnInit(): void {
    this.cargarDatosAsincronos();
  }

  cargarDatosAsincronos() {
    this.organizacionService.getPromociones().subscribe(data => {
      this.listaPromociones = data;
    });

    this.organizacionService.getPanoramasCarrusel().subscribe(data => {
      this.listaPanoramasCarrusel = data;
    });

    this.organizacionService.getPanoramas().subscribe(data => {
      this.listaPanoramas = data;
    });
  }

  seleccionarCategoria(cat: string) {
    this.categoriaSeleccionada = cat;
  }

  get panoramasFiltrados() {
    if (this.categoriaSeleccionada === 'Todos') {
      return this.listaPanoramas;
    }
    return this.listaPanoramas.filter(p => p.categoria === this.categoriaSeleccionada);
  }

  abrirRegistro() {
    console.log("Activando modal de registro para Turista...");
  }

}
