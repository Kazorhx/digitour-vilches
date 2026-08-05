import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PacksService } from './services/packs.service';
import { PackModel } from './models/packs.model';
import { Auth } from '../../../core/services/auth';
import { SociosService } from '../../socios/services/socios-services';

declare var Swal: any;

@Component({
  selector: 'app-packs-negocio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './packs-negocio.html',
  styleUrl: './packs-negocio.css'
})
export class PacksNegocioComponent implements OnInit {
  
  private packsService = inject(PacksService);
  private sociosService = inject(SociosService);
  private auth = inject(Auth);
  
  public listaPacks = signal<PackModel[]>([]);
  public isLoading = signal<boolean>(false);
  public alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);
  private idNegocio: number = 1;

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

  // Collaboration picklist properties
  public otrosSocios = signal<any[]>([]);
  public esColaboracion: boolean = false;
  public colaboradoresSeleccionadosIds: number[] = [];

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarPacks();
    this.cargarOtrosSocios();
  }

  cargarPacks(): void {
    this.isLoading.set(true);
    this.packsService.getPacks(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPacks.set(response.data || []);
        console.log('Packs cargados:', response.data);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Error al cargar packs', err);
        this.isLoading.set(false);
      }
    });
  }

  cargarOtrosSocios(): void {
    this.sociosService.getSocios().subscribe({
      next: (response) => {
        // filter out current business from collaborators list
        this.otrosSocios.set((response.data || []).filter((s: any) => s.id !== this.idNegocio));
      },
      error: (err) => console.error('Error al cargar otros socios:', err)
    });
  }

  public packEditando: PackModel | null = null;

  abrirModalCrear(): void {
    this.packEditando = null;
    this.esColaboracion = false;
    this.colaboradoresSeleccionadosIds = [];

    const form = document.getElementById('formPack') as HTMLFormElement;
    if (form) {
      form.reset();
      form.classList.remove('was-validated');
    }
    const modalTitle = document.getElementById('modalPackTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-suitcase-line me-2"></i>Crear Pack Turístico';
    
    const modalEl = document.getElementById('modalPack');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  abrirModalEditar(pack: PackModel): void {
    this.packsService.getPackDetail(this.idNegocio, pack.id).subscribe({
      next: (response) => {
        const detail = response.data;
        this.packEditando = detail;

        this.esColaboracion = !!detail.colaboradorIds?.length || !!detail.colaboradorId;
        this.colaboradoresSeleccionadosIds = detail.colaboradorIds || (detail.colaboradorId ? [detail.colaboradorId] : []);

        const titulo = document.getElementById('packTituloInput') as HTMLInputElement;
        const eslogan = document.getElementById('packEsloganInput') as HTMLInputElement;
        const descripcion = document.getElementById('packDescripcionInput') as HTMLTextAreaElement;
        
        if (titulo) titulo.value = detail.titulo;
        if (eslogan) eslogan.value = detail.encabezado || '';
        if (descripcion) descripcion.value = detail.texto1;

        const modalTitle = document.getElementById('modalPackTitle');
        if (modalTitle) modalTitle.innerHTML = '<i class="ri-edit-line me-2"></i>Editar Pack Turístico';

        const modalEl = document.getElementById('modalPack');
        if (modalEl) {
          const modal = new (window as any).bootstrap.Modal(modalEl);
          modal.show();
        }
      },
      error: (err) => {
        console.error('Error al obtener detalle del pack:', err);
      }
    });
  }

  isColaboradorSelected(id: any): boolean {
    return this.colaboradoresSeleccionadosIds.map(Number).includes(Number(id));
  }

  toggleColaborador(id: any): void {
    const numericId = Number(id);
    const idx = this.colaboradoresSeleccionadosIds.map(Number).indexOf(numericId);
    if (idx > -1) {
      this.colaboradoresSeleccionadosIds = this.colaboradoresSeleccionadosIds.filter(x => Number(x) !== numericId);
    } else {
      this.colaboradoresSeleccionadosIds = [...this.colaboradoresSeleccionadosIds, numericId];
    }
  }

  addColaborador(event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    const val = Number(selectEl.value);
    if (!val || isNaN(val)) return;

    if (!this.colaboradoresSeleccionadosIds.map(Number).includes(val)) {
      this.colaboradoresSeleccionadosIds = [...this.colaboradoresSeleccionadosIds, val];
    }
    selectEl.value = 'null';
  }

  removeColaborador(id: any): void {
    const numericId = Number(id);
    this.colaboradoresSeleccionadosIds = this.colaboradoresSeleccionadosIds.filter(x => Number(x) !== numericId);
  }

  getSocioNameById(id: any): string {
    const socio = this.otrosSocios().find(s => Number(s.id) === Number(id));
    return socio ? socio.business_name : '';
  }

  guardarPack(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    imagen: HTMLInputElement,
    eslogan?: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    // Slug generation replacing spaces with hyphens, removing accents and non-alphanumeric chars
    const slug = titulo.value.trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

    const firstColabId = this.esColaboracion && this.colaboradoresSeleccionadosIds.length ? this.colaboradoresSeleccionadosIds[0] : null;
    const colabIdsStr = this.esColaboracion && this.colaboradoresSeleccionadosIds.length ? this.colaboradoresSeleccionadosIds.join(',') : null;
    const esloganVal = eslogan ? eslogan.value.trim() : '';

    const modelData: Partial<PackModel> = {
      titulo: titulo.value.trim(),
      encabezado: esloganVal || null,
      texto1: descripcion.value.trim(),
      texto2: null,
      texto3: null,
      slug: slug,
      colaboradorId: firstColabId,
      colaboradorIds: this.esColaboracion ? this.colaboradoresSeleccionadosIds : []
    };

    if (this.packEditando) {
      // MODO EDICIÓN
      this.isLoading.set(true);
      this.packsService.updatePack(this.idNegocio, this.packEditando.id, modelData).subscribe({
        next: (response) => {
          console.log('✅ Pack actualizado exitosamente:', response);
          
          if (imagen.files && imagen.files[0]) {
            this.packsService.updateImagenPack(this.idNegocio, this.packEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen actualizada exitosamente');
                this.finalizarGuardado(titulo, descripcion, imagen, 'Pack actualizado exitosamente.');
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, descripcion, imagen, 'Pack actualizado exitosamente.');
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, imagen, 'Pack actualizado exitosamente.');
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('Error al actualizar pack', err);
          this.mostrarAlerta(err.error?.message || 'Error al actualizar el pack.', 'danger');
        }
      });
    } else {
      // MODO CREACIÓN
      this.isLoading.set(true);
      const formData = new FormData();
      formData.append('title', modelData.titulo!);
      if (modelData.encabezado) {
        formData.append('header', modelData.encabezado);
      }
      formData.append('text_1', modelData.texto1!);
      if (modelData.texto2) formData.append('text_2', modelData.texto2);
      if (modelData.texto3) formData.append('text_3', modelData.texto3);
      formData.append('slug', modelData.slug!);
      
      // Send collaborator business ids if selected
      if (this.esColaboracion && this.colaboradoresSeleccionadosIds.length) {
        formData.append('collaborator_business_id', String(this.colaboradoresSeleccionadosIds[0]));
        formData.append('collaborators', JSON.stringify(this.colaboradoresSeleccionadosIds));
      }

      if (imagen.files && imagen.files[0]) {
        formData.append('main_image', imagen.files[0]);
      }

      this.packsService.createPack(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Pack creado exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, imagen, 'Pack creado exitosamente.');
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al crear pack:', err);
          this.mostrarAlerta(err.error?.message || 'Error al crear el pack.', 'danger');
        }
      });
    }
  }

  finalizarGuardado(titulo: any, descripcion: any, imagen: any, mensajeExito: string = 'Pack guardado exitosamente.') {
    this.cargarPacks();
    this.mostrarAlerta(mensajeExito, 'success');
    const modalEl = document.getElementById('modalPack');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    titulo.value = '';
    descripcion.value = '';
    imagen.value = '';
    this.esColaboracion = false;
    this.colaboradoresSeleccionadosIds = [];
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

  eliminarPack(id: number): void {
    this.confirmarEliminacion('Esta acción eliminará el pack seleccionado y no se podrá deshacer.', () => {
      this.isLoading.set(true);
      this.packsService.deletePack(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Pack eliminado');
          this.cargarPacks();
          this.mostrarAlerta('Pack eliminado exitosamente.', 'success');
        },
        error: (err) => {
          console.error('Error al eliminar pack', err);
          this.isLoading.set(false);
          this.mostrarAlerta('Error al eliminar el pack.', 'danger');
        }
      });
    });
  }
}
