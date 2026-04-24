import { Component, AfterViewInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import DataTable from 'datatables.net-bs5';
// import DataTables from 'datatables.net';
import { Inject, inject } from '@angular/core';
import { DashboardService } from './services/dashboard-service';
import { DashboardResponseAges, DashboardResponseGenders, DashboardResponseCommunes } from './responses/dashboardresponses';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {

  private Dashboard_Service = inject(DashboardService);

  public ages = signal<string | null>(null);
  public genders = signal<string | null>(null);
  public communes = signal<string | null>(null);

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void
  {
    this.loadAges();
    this.loadGenders();
    this.loadCommunes();
  }

  loadAges(): void
  {
    this.isLoading.set(true);

    this.Dashboard_Service.getAges().subscribe({
      next: (response_ages) => {
        if (response_ages.success)
        {
          this.ages.set(response_ages.data.age_frecuente);
          // console.log(response_ages);
        }
        else
        {
          this.errorMessage.set(response_ages.message);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }

  loadGenders(): void
  {
    this.isLoading.set(true);

    this.Dashboard_Service.getGenders().subscribe({
      next: (response_genders) => {
        if (response_genders.success)
        {
          this.genders.set(response_genders.data.gender);
          // console.log(response_genders);
        }
        else
        {
          this.errorMessage.set(response_genders.message);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }

  loadCommunes(): void
  {
    this.isLoading.set(true);

    this.Dashboard_Service.getCommunes().subscribe({
      next: (response_communes) => {
        if (response_communes.success)
        {
          this.communes.set(response_communes.data.name);
          // console.log(response_communes);
        }
        else
        {
          this.errorMessage.set(response_communes.message);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }
  
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initTable();
      this.initTablePts();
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
        const api = this.api();

        api.columns().every(function (index) {
          let column = this;

          // tomar la segunda fila del thead
          let header = api.table().header();
          let secondRow = header.querySelectorAll('tr')[1];

          if (!secondRow) return;

          let cell = secondRow.children[index];

          // evitar filtro en columna acciones
          if (index === 4) {
            cell.innerHTML = '';
            return;
          }

          let title = column.header().textContent?.trim();
          let input = document.createElement('input');
          input.placeholder = 'Filtrar ' + title;
          input.className = 'form-control form-control-sm';

          cell.innerHTML = '';
          cell.appendChild(input);

          input.addEventListener('click', (e) => e.stopPropagation());
          input.addEventListener('mousedown', (e) => e.stopPropagation());

          input.addEventListener('keyup', () => {
            column.search(input.value).draw();
          });
        });
      }
    });
  }

  initTablePts() {
    new DataTable('#datatable-pts', {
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
        const api = this.api();

        api.columns().every(function (index) {
          let column = this;

          // tomar la segunda fila del thead
          let header = api.table().header();
          let secondRow = header.querySelectorAll('tr')[1];

          if (!secondRow) return;

          let cell = secondRow.children[index];

          // evitar filtro en columna acciones
          if (index === 4) {
            cell.innerHTML = '';
            return;
          }

          let title = column.header().textContent?.trim();
          let input = document.createElement('input');
          input.placeholder = 'Filtrar ' + title;
          input.className = 'form-control form-control-sm';

          cell.innerHTML = '';
          cell.appendChild(input);

          input.addEventListener('click', (e) => e.stopPropagation());
          input.addEventListener('mousedown', (e) => e.stopPropagation());

          input.addEventListener('keyup', () => {
            column.search(input.value).draw();
          });
        });
      }
    });
  }

}
