import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PromocionesService } from './services/promociones.service';
import { PromocionModel } from './models/promociones.model';
import { Auth } from '../../../core/services/auth';
import { PromocionesMapper } from './mappers/promociones.mapper';

@Component({
  selector: 'app-promociones-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promociones-negocio.html',
  styleUrl: './promociones-negocio.css'
})
export class PromocionesNegocioComponent implements OnInit {

  private promocionesService = inject(PromocionesService);
  private auth = inject(Auth);
  
  public listaPromociones = signal<PromocionModel[]>([]);
  public isLoading = signal<boolean>(false);
  private idNegocio: number = 1;

  public promoEditando: PromocionModel | null = null;

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarPromociones();
  }

  cargarPromociones(): void {
    this.isLoading.set(true);
    this.promocionesService.getPromociones(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPromociones.set(response.data || []);
        console.log('Promociones cargadas:', response.data);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error al cargar promociones', err);
        this.isLoading.set(false);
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
    const limite = document.getElementById('promoLimiteInput') as HTMLInputElement;

    if (titulo) titulo.value = promo.titulo;
    if (descripcion) descripcion.value = promo.texto1;
    if (highlight) highlight.value = promo.texto2 || '';
    if (puntos) puntos.value = promo.texto3 || '';
    if (limite) limite.value = String(promo.available_promotions || 0);

    const modalTitle = document.getElementById('modalPromoTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-edit-line me-2"></i>Editar Promoción';

    const modalEl = document.getElementById('modalPromocion');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  preventNegativeInput(event: KeyboardEvent): void {
    if (event.key === '-' || event.key === 'e' || event.key === '+' || event.key === ',') {
      event.preventDefault();
    }
  }

  validateNonNegative(event: any): void {
    const val = Number(event.target.value);
    if (val < 0 || isNaN(val)) {
      event.target.value = '0';
    }
  }

  guardarPromocion(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    highlight: HTMLInputElement,
    puntos: HTMLInputElement,
    limite: HTMLInputElement,
    imagen: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    let limitVal = Number(limite?.value || 0);
    if (limitVal < 0 || isNaN(limitVal)) {
      alert('El límite de canjes no puede ser negativo.');
      return;
    }

    const modelData: Partial<PromocionModel> = {
      titulo: titulo.value.trim(),
      texto1: descripcion.value.trim(),
      texto2: highlight.value.trim() || undefined,
      texto3: puntos.value.trim() || undefined,
      available_promotions: limitVal
    };

    if (this.promoEditando) {
      // MODO EDICIÓN
      this.isLoading.set(true);
      this.promocionesService.updatePromocion(this.idNegocio, this.promoEditando.id, modelData).subscribe({
        next: (response) => {
          console.log('✅ Promoción actualizada exitosamente:', response);

          if (imagen.files && imagen.files[0]) {
            this.promocionesService.updateImagenPromocion(this.idNegocio, this.promoEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen actualizada exitosamente');
                this.finalizarGuardado(titulo, descripcion, highlight, puntos, limite, imagen);
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, descripcion, highlight, puntos, limite, imagen);
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, highlight, puntos, limite, imagen);
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al actualizar promoción:', err);
          console.error('❌ Cuerpo detallado del error:', err.error);
          console.error('❌ Datos de validación (data):', err.error?.data);
          
          let errorMsg = 'Error al actualizar la promoción.';
          if (err.error && err.error.data) {
            errorMsg += '\n' + JSON.stringify(err.error.data, null, 2);
          } else if (err.error && err.error.errors) {
            errorMsg += '\n' + JSON.stringify(err.error.errors, null, 2);
          }
          alert(errorMsg);
        }
      });
    } else {
      // MODO CREACIÓN
      this.isLoading.set(true);
      const requestPayload = PromocionesMapper.FromModelToRequest(modelData);
      const formData = new FormData();
      formData.append('title', requestPayload.title);
      formData.append('description', requestPayload.description);
      formData.append('service_price', String(requestPayload.service_price));
      formData.append('discount_percentage', String(requestPayload.discount_percentage));
      formData.append('available_promotions', String(requestPayload.available_promotions));

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.promocionesService.createPromocion(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Promoción creada exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, highlight, puntos, limite, imagen);
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al crear promoción:', err);
          console.error('❌ Cuerpo detallado del error:', err.error);
          console.error('❌ Datos de validación (data):', err.error?.data);
          
          let errorMsg = 'Error al crear la promoción.';
          if (err.error && err.error.data) {
            errorMsg += '\n' + JSON.stringify(err.error.data, null, 2);
          } else if (err.error && err.error.errors) {
            errorMsg += '\n' + JSON.stringify(err.error.errors, null, 2);
          }
          alert(errorMsg);
        }
      });
    }
  }

  finalizarGuardado(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    highlight: HTMLInputElement,
    puntos: HTMLInputElement,
    limite: HTMLInputElement,
    imagen: HTMLInputElement
  ) {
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
    if (limite) limite.value = '';
    imagen.value = '';
  }

  eliminarPromocion(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta promoción? Esta acción no se puede deshacer.')) {
      this.isLoading.set(true);
      this.promocionesService.deletePromocion(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Promoción eliminada');
          this.cargarPromociones();
        },
        error: (err) => {
          console.error('Error al eliminar promoción', err);
          this.isLoading.set(false);
        }
      });
    }
  }
}
