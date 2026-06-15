import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PacksService } from './services/packs.service';
import { PackModel } from './models/packs.model';
import { Auth } from '../../../core/services/auth';
import { SociosService } from '../../socios/services/socios-services';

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
  private idNegocio: number = 1;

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
        const duracion = document.getElementById('packDuracionInput') as HTMLInputElement;
        const descripcion = document.getElementById('packDescripcionInput') as HTMLTextAreaElement;
        const infoAdicional = document.getElementById('packInfoAdicionalInput') as HTMLTextAreaElement;
        
        if (titulo) titulo.value = detail.titulo;
        if (duracion) duracion.value = detail.texto2 || '';
        if (descripcion) descripcion.value = detail.texto1;
        if (infoAdicional) infoAdicional.value = detail.texto3 || '';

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
    duracion: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    infoAdicional: HTMLTextAreaElement,
    imagen: HTMLInputElement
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

    const modelData: Partial<PackModel> = {
      titulo: titulo.value.trim(),
      encabezado: null,
      texto1: descripcion.value.trim(),
      texto2: duracion.value.trim() || null,
      texto3: infoAdicional.value.trim() || null,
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
                this.finalizarGuardado(titulo, duracion, descripcion, infoAdicional, imagen);
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, duracion, descripcion, infoAdicional, imagen);
              }
            });
          } else {
            this.finalizarGuardado(titulo, duracion, descripcion, infoAdicional, imagen);
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('Error al actualizar pack', err);
        }
      });
    } else {
      // MODO CREACIÓN
      this.isLoading.set(true);
      const formData = new FormData();
      formData.append('title', modelData.titulo!);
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
          this.finalizarGuardado(titulo, duracion, descripcion, infoAdicional, imagen);
        },
        error: (err) => {
          this.isLoading.set(false);
          console.error('❌ Error al crear pack:', err);
          alert('Error al crear el pack. Revisa la consola para más detalles.');
        }
      });
    }
  }

  finalizarGuardado(titulo: any, duracion: any, descripcion: any, infoAdicional: any, imagen: any) {
    this.cargarPacks();
    const modalEl = document.getElementById('modalPack');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    titulo.value = '';
    if (duracion) duracion.value = '';
    descripcion.value = '';
    if (infoAdicional) infoAdicional.value = '';
    imagen.value = '';
    this.esColaboracion = false;
    this.colaboradoresSeleccionadosIds = [];
  }

  eliminarPack(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este pack? Esta acción no se puede deshacer.')) {
      this.isLoading.set(true);
      this.packsService.deletePack(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Pack eliminado');
          this.cargarPacks();
        },
        error: (err) => {
          console.error('Error al eliminar pack', err);
          this.isLoading.set(false);
        }
      });
    }
  }
}
