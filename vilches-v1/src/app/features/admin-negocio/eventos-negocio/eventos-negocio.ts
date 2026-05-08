import { Component, AfterViewInit, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import DataTable from 'datatables.net-bs5';

import { EventosService } from './services/eventos.service';
import { EventoModel } from './models/eventos.model';

@Component({
  selector: 'app-eventos-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventos-negocio.html',
  styleUrl: './eventos-negocio.css'
})
export class EventosNegocioComponent implements OnInit, AfterViewInit {
  
  private eventosService = inject(EventosService);
  public listaEventos = signal<EventoModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
    this.cargarEventos();
  }

  cargarEventos(): void {
    this.eventosService.getEventos(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaEventos.set(response.data);
        console.log('Eventos cargados:', response.data);
      },
      error: (err: any) => {
        console.error('Error al cargar eventos', err);
      }
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initTable('#datatable', 4);
      this.initTable('#tablaAsistentes1', 4);
      this.initTable('#tablaAsistentes2', 4);
    }, 200);
  }

  initTable(selector: string, noFilterColIndex: number) {
    new DataTable(selector, {
      orderCellsTop: true,
      paging: true,
      searching: true,
      ordering: true,
      pageLength: 5,
      lengthMenu: [
        [5, 10, 25, 50, -1],
        [5, 10, 25, 50, "Todos"]
      ],
      columnDefs: [
        {
          targets: noFilterColIndex,
          orderable: false
        }
      ],
      language: {
        search: "Buscar:",
        lengthMenu: "Mostrar _MENU_ registros",
        info: "Mostrando _START_ a _END_ de _TOTAL_",
        paginate: {
          next: "Siguiente",
          previous: "Anterior"
        }
      },
      initComplete: function (this: any) {
        const api = this.api();
        api.columns().every(function (this: any, index: number) {
          let column = this;
          let header = api.table().header();
          let secondRow = header.querySelector('.filter-row');
          if (!secondRow) return;
          
          let cell = secondRow.children[index];
          let input = cell.querySelector('input');
          if (input) {
            input.addEventListener('click', (e: Event) => e.stopPropagation());
            input.addEventListener('mousedown', (e: Event) => e.stopPropagation());
            input.addEventListener('keyup', () => {
              column.search(input.value).draw();
            });
          }
        });
        
        if (selector !== '#datatable') {
          const tableEl = document.querySelector(selector);
          if (tableEl) {
            const parentCollapse = tableEl.closest('.collapse');
            if (parentCollapse) {
              parentCollapse.addEventListener('shown.bs.collapse', () => {
                api.columns.adjust();
              });
            }
          }
        }
      }
    });
  }

  addCodigoModal(): void {
    const container = document.getElementById('codigosListaModal');
    if (container) {
      const div = document.createElement('div');
      div.className = 'input-group mb-2';
      div.innerHTML = `<input class="form-control" placeholder="Código turista Ej: VLT-00123"><button class="btn btn-outline-danger" onclick="this.parentElement.remove()"><i class="ri-delete-bin-line"></i></button>`;
      container.appendChild(div);
    }
  }

  guardarEvento(
    titulo: HTMLInputElement,
    fecha: HTMLInputElement,
    hora: HTMLInputElement,
    descripcion: HTMLTextAreaElement,
    cupo: HTMLInputElement,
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
    const eventDatetime = `${fecha.value}T${hora.value}:00`;

    const body = {
      title: titulo.value.trim(),
      header: descripcion.value.trim().substring(0, 80),
      text_1: descripcion.value.trim(),
      text_2: `Cupo: ${cupo.value}`,
      text_3: `Puntos: ${puntos.value}`,
      slug: slug,
      event_datetime: eventDatetime
    };

    const imagenFile = imagen.files && imagen.files[0] ? imagen.files[0] : null;

    this.eventosService.createEvento(this.idNegocio, body).subscribe({
      next: (response) => {
        console.log('✅ Evento creado exitosamente:', response);

        // Si hay imagen, subirla por separado
        if (imagenFile && response.data?.id) {
          this.eventosService.updateImagenEvento(this.idNegocio, response.data.id, imagenFile).subscribe({
            next: () => console.log('✅ Imagen del evento subida'),
            error: (err) => console.error('⚠️ Evento creado pero falló la imagen:', err)
          });
        }

        this.cargarEventos();
        // Cerrar modal
        const modalEl = document.getElementById('modalEvento');
        if (modalEl) {
          const modal = (window as any).bootstrap?.Modal?.getInstance(modalEl);
          modal?.hide();
        }
        // Limpiar formulario
        titulo.value = '';
        fecha.value = '';
        hora.value = '';
        descripcion.value = '';
        cupo.value = '';
        puntos.value = '';
        imagen.value = '';
        form?.classList.remove('was-validated');
      },
      error: (err) => {
        console.error('❌ Error al crear evento:', err);
        alert('Error al crear el evento. Revisa la consola para más detalles.');
      }
    });
  }
}
