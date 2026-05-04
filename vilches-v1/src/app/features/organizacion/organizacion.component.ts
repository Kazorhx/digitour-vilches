import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrganizacionService } from './organizacion.service';
import { BannerComponent } from './components/banner/banner';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { OrganizacionApiService } from './services/organizacion-api.service';
import { OrganizacionDisplayModel } from './models/organizacion.model';
import { inject } from '@angular/core';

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

  private orgApiService = inject(OrganizacionApiService);

  public cartel_vilches = signal<OrganizacionDisplayModel | null>(null);

  ngOnInit(): void {
    this.cargarDatosAsincronos();
    this.loadCartelVilches();
  }

  loadCartelVilches(): void
  {
    this.orgApiService.getDisplay().subscribe({
      next: (response) => {
        this.cartel_vilches.set(response.data);
        console.log('Display organización cargado:', response.data);
      },
      error: (err) => {
        console.error('Error al cargar display:', err);
      }
    });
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
