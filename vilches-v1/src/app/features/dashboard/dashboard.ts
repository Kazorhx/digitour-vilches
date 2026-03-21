import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import DataTable from 'datatables.net-bs5';
// import DataTables from 'datatables.net';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initTable();
    }, 200); // evita errores de render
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
          targets: 3, // columna SORT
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

}
