import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PromocionesService } from './services/promociones.service';
import { PromocionModel } from './models/promociones.model';

@Component({
  selector: 'app-promociones-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promociones-negocio.html',
  styleUrl: './promociones-negocio.css'
})
export class PromocionesNegocioComponent implements OnInit {

  private promocionesService = inject(PromocionesService);
  public listaPromociones = signal<PromocionModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  public promoEditando: PromocionModel | null = null;

  ngOnInit(): void {
    this.cargarPromociones();
  }

  cargarPromociones(): void {
    this.promocionesService.getPromociones(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPromociones.set(response.data);
        console.log('Promociones cargadas:', response.data);
      },
      error: (err: any) => {
        console.error('Error al cargar promociones', err);
      }
    });
  }

  abrirModalCrear(): void {
    this.promoEditando = null;
    const form = document.getElementById('formPromo') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }
    const modalTitle = document.getElementById('modalPromoTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-price-tag-3-line me-2"></i>Crear Promoción';

    const modalEl = document.getElementById('modalPromocion');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  abrirModalEditar(promo: PromocionModel): void {
    this.promoEditando = promo;

    const titulo = document.getElementById('promoTituloInput') as HTMLInputElement;
    const descripcion = document.getElementById('promoDescripcionInput') as HTMLTextAreaElement;
    const highlight = document.getElementById('promoHighlightInput') as HTMLInputElement;
    const puntos = document.getElementById('promoPuntosInput') as HTMLInputElement;

    if (titulo) titulo.value = promo.titulo;
    if (descripcion) descripcion.value = promo.texto1;
    if (highlight && promo.texto2) highlight.value = promo.texto2;
    if (puntos && promo.texto3) puntos.value = promo.texto3;

    const modalTitle = document.getElementById('modalPromoTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-edit-line me-2"></i>Editar Promoción';

    const modalEl = document.getElementById('modalPromocion');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  guardarPromocion(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    highlight: HTMLInputElement,
    puntos: HTMLInputElement,
    imagen: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    const slug = titulo.value.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const requestPayload = {
      titulo: titulo.value.trim(),
      encabezado: descripcion.value.trim().substring(0, 80),
      texto1: descripcion.value.trim(),
      texto2: highlight.value.trim() || undefined,
      texto3: puntos.value.trim() || undefined,
      slug: slug
    };

    if (this.promoEditando) {
      // MODO EDICIÓN
      this.promocionesService.updatePromocion(this.idNegocio, this.promoEditando.id, requestPayload).subscribe({
        next: (response) => {
          console.log('✅ Promoción actualizada exitosamente:', response);

          if (imagen.files && imagen.files[0]) {
            this.promocionesService.updateImagenPromocion(this.idNegocio, this.promoEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen actualizada exitosamente');
                this.finalizarGuardado(titulo, descripcion, highlight, puntos, imagen);
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, descripcion, highlight, puntos, imagen);
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, highlight, puntos, imagen);
          }
        },
        error: (err) => console.error('Error al actualizar promoción', err)
      });
    } else {
      // MODO CREACIÓN
      const formData = new FormData();
      formData.append('title', requestPayload.titulo);
      formData.append('header', requestPayload.encabezado);
      formData.append('text_1', requestPayload.texto1);
      if (requestPayload.texto2) formData.append('text_2', requestPayload.texto2);
      if (requestPayload.texto3) formData.append('text_3', requestPayload.texto3);
      formData.append('slug', requestPayload.slug);

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.promocionesService.createPromocion(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Promoción creada exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, highlight, puntos, imagen);
        },
        error: (err) => {
          console.error('❌ Error al crear promoción:', err);
          alert('Error al crear la promoción. Revisa la consola para más detalles.');
        }
      });
    }
  }

  finalizarGuardado(titulo: any, descripcion: any, highlight: any, puntos: any, imagen: any) {
    this.cargarPromociones();
    const modalEl = document.getElementById('modalPromocion');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    titulo.value = '';
    descripcion.value = '';
    highlight.value = '';
    puntos.value = '';
    imagen.value = '';
  }

  eliminarPromocion(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta promoción? Esta acción no se puede deshacer.')) {
      this.promocionesService.deletePromocion(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Promoción eliminada');
          this.cargarPromociones();
        },
        error: (err) => {
          console.error('Error al eliminar promoción', err);
        }
      });
    }
  }
}
