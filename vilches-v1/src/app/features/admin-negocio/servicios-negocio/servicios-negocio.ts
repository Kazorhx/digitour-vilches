import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServiciosService } from './services/servicios.service';
import { ServicioModel } from './models/servicios.model';
import { Auth } from '../../../core/services/auth';

declare var Swal: any;

@Component({
  selector: 'app-servicios-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios-negocio.html',
  styleUrl: './servicios-negocio.css'
})
export class ServiciosNegocioComponent implements OnInit {
  private serviciosService = inject(ServiciosService);
  private auth = inject(Auth);

  public listaServicios = signal<ServicioModel[]>([]);
  public servicioSeleccionado: ServicioModel | null = null;
  public servicioEditando: ServicioModel | null = null;

  public isLoading = signal<boolean>(false);
  public errorMessage = signal<string | null>(null);

  public alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);

  mostrarAlerta(text: string, type: 'success' | 'danger' | 'warning' | 'info' = 'success'): void {
    const icons = {
      success: 'ri-checkbox-circle-fill',
      danger: 'ri-error-warning-fill',
      warning: 'ri-alert-fill',
      info: 'ri-information-fill'
    };
    this.alertMessage.set({
      text,
      type,
      icon: icons[type] || icons.info
    });
    setTimeout(() => {
      this.alertMessage.set(null);
    }, 6000);
  }

  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.serviciosService.getServicios(this.idNegocio).subscribe({
      next: (response) => {
        this.listaServicios.set(response.data || []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar servicios:', err);
        this.errorMessage.set('Error al cargar servicios del negocio.');
        this.isLoading.set(false);
      }
    });
  }

  abrirModalCrear(): void {
    this.servicioEditando = null;
    const form = document.getElementById('formServicio') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }
    const modalTitle = document.getElementById('modalServicioTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="las la-concierge-bell me-2"></i>Crear Servicio';

    const modalEl = document.getElementById('modalServicio');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  abrirModalEditar(servicio: ServicioModel): void {
    this.servicioEditando = servicio;

    const form = document.getElementById('formServicio') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }

    const tituloInput = document.getElementById('servicioTituloInput') as HTMLInputElement;
    const descripcionInput = document.getElementById('servicioDescripcionInput') as HTMLTextAreaElement;

    if (tituloInput) tituloInput.value = servicio.titulo;
    if (descripcionInput) descripcionInput.value = servicio.descripcion;

    const modalTitle = document.getElementById('modalServicioTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="las la-concierge-bell me-2"></i>Editar Servicio';

    const modalEl = document.getElementById('modalServicio');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  guardarServicio(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    imagen: HTMLInputElement
  ): void {
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const tituloVal = titulo.value.trim();
    const descripcionVal = descripcion.value.trim();

    if (this.servicioEditando) {
      // MODO EDICIÓN
      const requestPayload = {
        titulo: tituloVal,
        descripcion: descripcionVal
      };

      this.serviciosService.updateServicio(this.idNegocio, this.servicioEditando.id, requestPayload).subscribe({
        next: (response) => {
          console.log('✅ Servicio actualizado exitosamente:', response);

          // Si hay una imagen seleccionada, la actualizamos mediante su endpoint multipart/form-data
          if (imagen.files && imagen.files[0]) {
            this.serviciosService.updateImagenServicio(this.idNegocio, this.servicioEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen del servicio actualizada exitosamente');
                this.finalizarGuardado(titulo, descripcion, imagen, 'Servicio actualizado con éxito.');
              },
              error: (err) => {
                console.error('Error al actualizar imagen del servicio:', err);
                this.finalizarGuardado(titulo, descripcion, imagen, 'Servicio guardado, pero falló la actualización de la imagen.');
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, imagen, 'Servicio actualizado con éxito.');
          }
        },
        error: (err) => {
          console.error('Error al actualizar servicio:', err);
          this.mostrarAlerta('Error al actualizar el servicio.', 'danger');
          this.isLoading.set(false);
        }
      });
    } else {
      // MODO CREACIÓN
      const formData = new FormData();
      formData.append('title', tituloVal);
      formData.append('description', descripcionVal);

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.serviciosService.createServicio(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Servicio creado exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, imagen, 'Servicio creado con éxito.');
        },
        error: (err) => {
          console.error('Error al crear servicio:', err);
          this.mostrarAlerta('Error al crear el servicio.', 'danger');
          this.isLoading.set(false);
        }
      });
    }
  }

  finalizarGuardado(titulo: HTMLInputElement, descripcion: HTMLTextAreaElement, imagen: HTMLInputElement, mensajeExito: string = 'Servicio guardado con éxito.'): void {
    this.cargarServicios();
    const modalEl = document.getElementById('modalServicio');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    // Limpiar campos
    titulo.value = '';
    descripcion.value = '';
    imagen.value = '';
    this.servicioEditando = null;
    this.mostrarAlerta(mensajeExito, 'success');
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

  eliminarServicio(id: number): void {
    this.confirmarEliminacion('Esta acción eliminará el servicio seleccionado.', () => {
      this.isLoading.set(true);
      this.serviciosService.deleteServicio(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Servicio eliminado');
          this.mostrarAlerta('Servicio eliminado con éxito.', 'success');
          this.cargarServicios();
        },
        error: (err) => {
          console.error('Error al eliminar servicio:', err);
          this.mostrarAlerta('Error al eliminar el servicio.', 'danger');
          this.isLoading.set(false);
        }
      });
    });
  }

  restaurarServicio(id: number): void {
    this.isLoading.set(true);
    this.serviciosService.restoreServicio(this.idNegocio, id).subscribe({
      next: () => {
        console.log('✅ Servicio restaurado');
        this.cargarServicios();
      },
      error: (err) => {
        console.error('Error al restaurar servicio:', err);
        this.errorMessage.set('Error al restaurar el servicio.');
        this.isLoading.set(false);
      }
    });
  }
}
