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
}
