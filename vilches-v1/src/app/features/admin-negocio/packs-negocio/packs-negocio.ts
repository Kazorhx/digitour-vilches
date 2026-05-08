import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PacksService } from './services/packs.service';
import { PackModel } from './models/packs.model';

@Component({
  selector: 'app-packs-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './packs-negocio.html',
  styleUrl: './packs-negocio.css'
})
export class PacksNegocioComponent implements OnInit {
  
  private packsService = inject(PacksService);
  public listaPacks = signal<PackModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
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
    const val = input.value.trim();
    if (!val) return;
    const container = document.getElementById('packServiciosModal');
    if (container) {
      const span = document.createElement('span');
      span.className = 'badge badge-success me-1';
      span.innerHTML = `${val} <span onclick="this.parentElement.remove()" style="cursor:pointer;margin-left:4px">×</span>`;
      container.appendChild(span);
    }
    input.value = '';
  }

  guardarPack(
    titulo: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    precio: HTMLInputElement,
    duracion: HTMLSelectElement,
    imagen: HTMLInputElement
  ): void {
    // Validar campos requeridos
    const form = titulo.closest('form');
    if (form) {
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
    }

    const slug = titulo.value.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const body = {
      title: titulo.value.trim(),
      header: descripcion.value.trim().substring(0, 80),
      text_1: descripcion.value.trim(),
      text_2: `Precio: ${precio.value}`,
      text_3: `Duración: ${duracion.value}`,
      slug: slug
    };

    const imagenFile = imagen.files && imagen.files[0] ? imagen.files[0] : null;

    this.packsService.createPack(this.idNegocio, body).subscribe({
      next: (response) => {
        console.log('✅ Pack creado exitosamente:', response);

        // Si hay imagen, subirla por separado
        if (imagenFile && response.data?.id) {
          this.packsService.updateImagenPack(this.idNegocio, response.data.id, imagenFile).subscribe({
            next: () => console.log('✅ Imagen del pack subida'),
            error: (err) => console.error('⚠️ Pack creado pero falló la imagen:', err)
          });
        }

        this.cargarPacks();
        // Cerrar modal
        const modalEl = document.getElementById('modalPack');
        if (modalEl) {
          const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
          modal?.hide();
        }
        // Limpiar formulario
        titulo.value = '';
        descripcion.value = '';
        precio.value = '';
        duracion.value = '';
        imagen.value = '';
        form?.classList.remove('was-validated');
      },
      error: (err) => {
        console.error('❌ Error al crear pack:', err);
        alert('Error al crear el pack. Revisa la consola para más detalles.');
      }
    });
  }
}
