import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localeEsCl from '@angular/common/locales/es-CL';

import { PromocionesService } from './services/promociones.service';
import { PromocionModel } from './models/promociones.model';
import { Auth } from '../../../core/services/auth';
import { PromocionesMapper } from './mappers/promociones.mapper';

declare var Swal: any;

registerLocaleData(localeEsCl, 'es-CL');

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
  public alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);
  private idNegocio: number = 1;

  public promoEditando: PromocionModel | null = null;
  public promotionType = signal<'discount' | 'gift'>('discount');

  mostrarAlerta(text: string, type: 'success' | 'danger' | 'warning' | 'info' = 'success'): void {
    const iconMap = {
      success: 'ri-checkbox-circle-fill',
      danger: 'ri-error-warning-fill',
      warning: 'ri-alert-fill',
      info: 'ri-information-fill'
    };
    this.alertMessage.set({
      text,
      type,
      icon: iconMap[type]
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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
    const modalEl = document.getElementById('modalSeleccionarTipoPromo');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  seleccionarTipoYCrear(type: 'discount' | 'gift'): void {
    // 1. Ocultar el modal de selección
    const selectModalEl = document.getElementById('modalSeleccionarTipoPromo');
    if (selectModalEl) {
      const selectModal = (window as any).bootstrap?.Modal?.getInstance(selectModalEl);
      selectModal?.hide();
    }

    // 2. Preparar el modal de creación
    this.promoEditando = null;
    this.promotionType.set(type);

    const form = document.getElementById('formPromo') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }
    const modalTitle = document.getElementById('modalPromoTitle');
    if (modalTitle) modalTitle.innerHTML = `<i class="ri-add-line me-2"></i>Crear Promoción (${type === 'discount' ? 'Descuento' : 'Flexible'})`;

    // 3. Mostrar el modal de creación con un leve delay de transición
    setTimeout(() => {
      const modalEl = document.getElementById('modalPromocion');
      if (modalEl) {
        const modal = new (window as any).bootstrap.Modal(modalEl);
        modal.show();
      }
    }, 150);
  }

  abrirModalEditar(promo: PromocionModel): void {
    this.promoEditando = promo;
    const type = promo.promotion_type || 'discount';
    this.promotionType.set(type);

    const titulo = document.getElementById('promoTituloInput') as HTMLInputElement;
    const descripcion = document.getElementById('promoDescripcionInput') as HTMLTextAreaElement;
    const limite = document.getElementById('promoLimiteInput') as HTMLInputElement;

    if (titulo) titulo.value = promo.titulo;
    if (descripcion) descripcion.value = promo.texto1;
    if (limite) limite.value = String(promo.available_promotions || 0);

    setTimeout(() => {
      const highlight = document.getElementById('promoHighlightInput') as HTMLInputElement;
      if (highlight) highlight.value = promo.highlight_text || '';

      if (type === 'discount') {
        const precioServicio = document.getElementById('promoPrecioServicioInput') as HTMLInputElement;
        const porcentajeDescuento = document.getElementById('promoPorcentajeDescuentoInput') as HTMLInputElement;
        if (precioServicio) precioServicio.value = promo.service_price ? new Intl.NumberFormat('es-CL').format(promo.service_price) : '';
        if (porcentajeDescuento) porcentajeDescuento.value = String(promo.discount_percentage || '');
      } else {
        const puntos = document.getElementById('promoPuntosInput') as HTMLInputElement;
        if (puntos) puntos.value = String(promo.required_points || '');
      }
    }, 50);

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

  onPrecioServicioChange(event: any): void {
    let valor = event.target.value;
    let soloNumeros = valor.replace(/\D/g, '');
    if (soloNumeros.length > 0) {
      const parsed = parseInt(soloNumeros, 10);
      event.target.value = new Intl.NumberFormat('es-CL').format(parsed);
    } else {
      event.target.value = '';
    }
  }

  guardarPromocion(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    precioServicio: HTMLInputElement | null,
    porcentajeDescuento: HTMLInputElement | null,
    highlight: HTMLInputElement | null,
    puntos: HTMLInputElement | null,
    limite: HTMLInputElement,
    imagen: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    // Validar que la fotografía sea obligatoria (si es nueva, o si se edita una sin foto previa)
    if (!imagen.files || !imagen.files[0]) {
      const hasImage = this.promoEditando && this.promoEditando.imagenPrincipalUrl;
      if (!hasImage) {
        this.mostrarAlerta('Debe seleccionar una imagen para la promoción.', 'warning');
        return;
      }
    }

    let limitVal = Number(limite?.value || 0);
    if (limitVal < 0 || isNaN(limitVal)) {
      this.mostrarAlerta('El límite de canjes no puede ser negativo.', 'warning');
      return;
    }

    const modelData: Partial<PromocionModel> = {
      promotion_type: this.promotionType(),
      titulo: titulo.value.trim(),
      texto1: descripcion.value.trim(),
      available_promotions: limitVal
    };

    if (this.promotionType() === 'discount') {
      const rawPrice = precioServicio?.value || '';
      const priceVal = Number(rawPrice.replace(/\D/g, ''));
      const pctVal = Number(porcentajeDescuento?.value || 0);
      if (priceVal <= 0 || isNaN(priceVal)) {
        this.mostrarAlerta('El precio del servicio debe ser mayor a 0.', 'warning');
        return;
      }
      if (pctVal <= 0 || pctVal > 100 || isNaN(pctVal)) {
        this.mostrarAlerta('El porcentaje de descuento debe estar entre 1 y 100.', 'warning');
        return;
      }
      modelData.service_price = priceVal;
      modelData.discount_percentage = pctVal;
    } else {
      const highlightVal = highlight?.value.trim() || '';
      if (!highlightVal) {
        this.mostrarAlerta('Debe ingresar el texto llamativo.', 'warning');
        return;
      }
      if (/descuento|discount|desc/i.test(highlightVal)) {
        this.mostrarAlerta('El texto llamativo para promociones de tipo flexible no puede incluir la palabra "descuento" ni sus derivados.', 'warning');
        return;
      }
      modelData.highlight_text = highlightVal;

      const puntosVal = Number(puntos?.value || 0);
      if (puntosVal < 0 || isNaN(puntosVal) || !puntos?.value.trim()) {
        this.mostrarAlerta('Debe ingresar los puntos requeridos para el canje.', 'warning');
        return;
      }
      modelData.required_points = puntosVal;
    }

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
                this.finalizarGuardado(titulo, descripcion, precioServicio, porcentajeDescuento, highlight, puntos, limite, imagen, 'Promoción actualizada con éxito.');
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, descripcion, precioServicio, porcentajeDescuento, highlight, puntos, limite, imagen, 'Promoción actualizada con éxito.');
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, precioServicio, porcentajeDescuento, highlight, puntos, limite, imagen, 'Promoción actualizada con éxito.');
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al actualizar promoción:', err);
          console.error('❌ Cuerpo detallado del error:', err.error);
          
          let errorMsg = err.error?.message || 'Error al actualizar la promoción.';
          if (err.error && err.error.data) {
            errorMsg += '\n' + JSON.stringify(err.error.data, null, 2);
          } else if (err.error && err.error.errors) {
            errorMsg += '\n' + JSON.stringify(err.error.errors, null, 2);
          }
          this.mostrarAlerta(errorMsg, 'danger');
        }
      });
    } else {
      // MODO CREACIÓN
      this.isLoading.set(true);
      const formData = new FormData();
      formData.append('promotion_type', modelData.promotion_type!);
      formData.append('title', modelData.titulo!);
      formData.append('description', modelData.texto1!);
      formData.append('available_promotions', String(modelData.available_promotions || 0));

      if (modelData.promotion_type === 'discount') {
        formData.append('service_price', String(modelData.service_price || 0));
        formData.append('discount_percentage', String(modelData.discount_percentage || 0));
      } else {
        formData.append('required_points', String(modelData.required_points || 0));
        if (modelData.highlight_text) {
          formData.append('highlight_text', modelData.highlight_text);
        }
      }

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.promocionesService.createPromocion(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Promoción creada exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, precioServicio, porcentajeDescuento, highlight, puntos, limite, imagen, 'Promoción creada con éxito.');
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al crear promoción:', err);
          
          let errorMsg = err.error?.message || 'Error al crear la promoción.';
          if (err.error && err.error.data) {
            errorMsg += '\n' + JSON.stringify(err.error.data, null, 2);
          } else if (err.error && err.error.errors) {
            errorMsg += '\n' + JSON.stringify(err.error.errors, null, 2);
          }
          this.mostrarAlerta(errorMsg, 'danger');
        }
      });
    }
  }

  finalizarGuardado(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    precioServicio: HTMLInputElement | null,
    porcentajeDescuento: HTMLInputElement | null,
    highlight: HTMLInputElement | null,
    puntos: HTMLInputElement | null,
    limite: HTMLInputElement,
    imagen: HTMLInputElement,
    mensajeExito: string = 'Promoción guardada con éxito.'
  ) {
    this.cargarPromociones();
    this.mostrarAlerta(mensajeExito, 'success');
    const modalEl = document.getElementById('modalPromocion');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    titulo.value = '';
    descripcion.value = '';
    if (precioServicio) precioServicio.value = '';
    if (porcentajeDescuento) porcentajeDescuento.value = '';
    if (highlight) highlight.value = '';
    if (puntos) puntos.value = '';
    if (limite) limite.value = '';
    imagen.value = '';
  }

  confirmarEliminacion(mensaje: string, callback: () => void): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: mensaje,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'rounded-4 border-0 shadow-lg p-4',
        title: 'fw-bold text-dark fs-4 mb-2',
        htmlContainer: 'text-secondary mb-3',
        confirmButton: 'btn btn-danger px-4 py-2 rounded-3 me-2 fw-semibold shadow-sm',
        cancelButton: 'btn btn-light px-4 py-2 rounded-3 fw-semibold border'
      },
      buttonsStyling: false
    }).then((result: any) => {
      if (result.isConfirmed) {
        callback();
      }
    });
  }

  eliminarPromocion(id: number): void {
    this.confirmarEliminacion('Esta acción eliminará la promoción seleccionada y no se podrá deshacer.', () => {
      this.isLoading.set(true);
      this.promocionesService.deletePromocion(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Promoción eliminada');
          this.cargarPromociones();
          this.mostrarAlerta('Promoción eliminada con éxito.', 'success');
        },
        error: (err) => {
          console.error('Error al eliminar promoción', err);
          this.isLoading.set(false);
          this.mostrarAlerta('Error al eliminar la promoción.', 'danger');
        }
      });
    });
  }
}
