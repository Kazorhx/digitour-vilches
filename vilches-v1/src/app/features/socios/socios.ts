import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { SociosService } from './services/socios-services';
import { SociosModel } from './models/socios.model';
import { CategoriaModel } from './models/categorias.model';
import { forkJoin } from 'rxjs';

export interface PestañaCategoria {
  id: number | string;
  name: string;
}

export interface SocioConHtml extends SociosModel {
  descripcionSegura?: SafeHtml;
}

@Component({
  selector: 'app-socios',
  standalone: true,
  imports: [CommonModule, Breadcrumbs, RouterLink, RouterOutlet],
  templateUrl: './socios.html',
  styleUrl: './socios.css',
})
export class Socios implements OnInit {
  private sociosServices = inject(SociosService);
  private sanitizer = inject(DomSanitizer);

  public listaSocios = signal<SocioConHtml[]>([]);
  public listaCategoriasBackend = signal<CategoriaModel[]>([]);
  public isLoading = signal<boolean>(true);

  public categoriaSeleccionada = signal<PestañaCategoria>({ id: 'Todos', name: 'Todos' });

  public categorias = computed<PestañaCategoria[]>(() => {
    const delBackend = this.listaCategoriasBackend();
    return [{ id: 'Todos', name: 'Todos' }, ...delBackend];
  });

  public sociosFiltrados = computed<SocioConHtml[]>(() => {
    const seleccionada = this.categoriaSeleccionada();
    const socios = this.listaSocios();

    if (seleccionada.id === 'Todos') {
      return socios;
    }
    return socios.filter(socio => socio.category_id === seleccionada.id);
  });

  ngOnInit(): void {
    this.cargarDatos();
  }

  public seleccionarCategoria(categoria: PestañaCategoria): void {
    this.categoriaSeleccionada.set(categoria);
  }

  private cargarDatos(): void {
    this.isLoading.set(true);

    forkJoin({
      socios: this.sociosServices.getSocios(),
      categorias: this.sociosServices.getCategoriasSocios()
    }).subscribe({
      next: ({ socios, categorias }) => {
        const sociosMapeados: SocioConHtml[] = socios.data.map(socio => {
          const tieneDescripcion = socio.description && socio.description.trim().length > 0;

          let textoFinal = '';
          if (tieneDescripcion) {
            textoFinal = socio.description!.length > 80 
              ? socio.description!.substring(0, 80) + '...' 
              : socio.description!;
          } else {
            textoFinal = '<span class="text-muted">El negocio no posee una descripción actualmente.</span>';
          }

          return {
            ...socio,
            descripcionSegura: this.sanitizer.bypassSecurityTrustHtml(textoFinal)
          };
        });

        this.listaSocios.set(sociosMapeados);
        this.listaCategoriasBackend.set(categorias.data);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error cargando los datos de socios/categorías:', error);
        this.isLoading.set(false);
      }
    });
  }
}