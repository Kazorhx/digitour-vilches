import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PacksService } from './services/packs.service';
import { PackModel } from './models/packs.model';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-packs-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packs-negocio.html',
  styleUrl: './packs-negocio.css'
})
export class PacksNegocioComponent implements OnInit {
  
  private packsService = inject(PacksService);
  private auth = inject(Auth);
  
  public listaPacks = signal<PackModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarPacks();
  }

  cargarPacks(): void {
    this.packsService.getPacks(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPacks.set(response.data);
        console.log('Packs cargados:', response.data);
      },
      error: (err: any) => {
        console.error('Error al cargar packs', err);
      }
    });
  }
  addPackServicioModal(input: HTMLInputElement): void {
    if (!input.value.trim()) return;
    const container = input.parentElement;
    if (container) {
      const div = document.createElement('div');
      div.className = 'input-group mt-2';
      div.innerHTML = `<input class="form-control form-control-sm" value="${input.value.trim()}" readonly><button class="btn btn-outline-danger btn-sm" onclick="this.parentElement.remove()"><i class="ri-delete-bin-line"></i></button>`;
      container.parentElement?.insertBefore(div, container.nextSibling);
      input.value = '';
    }
  }

  public packEditando: PackModel | null = null;

  abrirModalCrear(): void {
    this.packEditando = null;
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
    this.packEditando = pack;
    
    const titulo = document.getElementById('packTituloInput') as HTMLInputElement;
    const descripcion = document.getElementById('packDescripcionInput') as HTMLTextAreaElement;
    const precio = document.getElementById('packPrecioInput') as HTMLInputElement;
    const duracion = document.getElementById('packDuracionInput') as HTMLInputElement;
    
    if (titulo) titulo.value = pack.titulo;
    if (descripcion) descripcion.value = pack.texto1;
    if (precio && pack.texto2) precio.value = pack.texto2;
    if (duracion && pack.texto3) duracion.value = pack.texto3;

    const modalTitle = document.getElementById('modalPackTitle');
    if (modalTitle) modalTitle.innerHTML = '<i class="ri-edit-line me-2"></i>Editar Pack Turístico';

    const modalEl = document.getElementById('modalPack');
    if (modalEl) {
      const modal = new (window as any).bootstrap.Modal(modalEl);
      modal.show();
    }
  }

  guardarPack(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    precio: HTMLInputElement,
    duracion: HTMLInputElement,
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
      texto2: precio.value.trim(),
      texto3: duracion.value.trim(),
      slug: slug
    };

    if (this.packEditando) {
      // MODO EDICIÓN
      this.packsService.updatePack(this.idNegocio, this.packEditando.id, requestPayload).subscribe({
        next: (response) => {
          console.log('✅ Pack actualizado exitosamente:', response);
          
          if (imagen.files && imagen.files[0]) {
            this.packsService.updateImagenPack(this.idNegocio, this.packEditando!.id, imagen.files[0]).subscribe({
              next: () => {
                console.log('✅ Imagen actualizada exitosamente');
                this.finalizarGuardado(titulo, descripcion, precio, duracion, imagen);
              },
              error: (err) => {
                console.error('Error al actualizar imagen:', err);
                this.finalizarGuardado(titulo, descripcion, precio, duracion, imagen);
              }
            });
          } else {
            this.finalizarGuardado(titulo, descripcion, precio, duracion, imagen);
          }
        },
        error: (err) => console.error('Error al actualizar pack', err)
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

      this.packsService.createPack(this.idNegocio, formData).subscribe({
        next: (response) => {
          console.log('✅ Pack creado exitosamente:', response);
          this.finalizarGuardado(titulo, descripcion, precio, duracion, imagen);
        },
        error: (err) => {
          console.error('❌ Error al crear pack:', err);
          alert('Error al crear el pack. Revisa la consola para más detalles.');
        }
      });
    }
  }

  finalizarGuardado(titulo: any, descripcion: any, precio: any, duracion: any, imagen: any) {
    this.cargarPacks();
    const modalEl = document.getElementById('modalPack');
    if (modalEl) {
      const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
      modal?.hide();
    }
    titulo.value = '';
    descripcion.value = '';
    precio.value = '';
    duracion.value = '';
    imagen.value = '';
  }

  eliminarPack(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este pack? Esta acción no se puede deshacer.')) {
      this.packsService.deletePack(this.idNegocio, id).subscribe({
        next: () => {
          console.log('✅ Pack eliminado');
          this.cargarPacks();
        },
        error: (err) => {
          console.error('Error al eliminar pack', err);
        }
      });
    }
  }
}
