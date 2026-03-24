import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import DataTable from 'datatables.net-bs5';

@Component({
  selector: 'app-eventos-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eventos-negocio.html',
  styleUrl: './eventos-negocio.css'
})
export class EventosNegocioComponent implements AfterViewInit {
  
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initTable();
    }, 200);
  }

  initTable() {
    new DataTable('#datatable', {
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
          targets: 4,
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
      initComplete: function () {
        this.api().columns().every(function () {
          let column = this;
          let footer = column.footer();
          if (!footer) return;
          let title = footer.textContent;
          if(title === "Acciones") return; 

          let input = document.createElement('input');
          input.placeholder = title;
          input.style.width = '100%';
          input.classList.add('form-control', 'form-control-sm');
          column.footer().replaceChildren(input);
          input.addEventListener('keyup', () => {
            column.search(input.value).draw();
          });
        });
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
