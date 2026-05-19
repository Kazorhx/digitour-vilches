import { Component, AfterViewInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import DataTable from 'datatables.net-bs5';
// import DataTables from 'datatables.net';
import { Inject, inject } from '@angular/core';
import { DashboardService } from './services/dashboard-service';
import { MetricsDashboard, DashboardAges, DashboardGenders, DashboardCommunes } from './models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {

  private Dashboard_Service = inject(DashboardService);

  public MetricsDashboard = signal<MetricsDashboard | null>(null);
  public ages = signal<DashboardAges[]>([]);
  public genders = signal<DashboardGenders[]>([]);
  public communes = signal<DashboardCommunes[]>([]);

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void
  {
    this.loadMetricsDashboard();
  }

  loadMetricsDashboard(): void
  {
    this.isLoading.set(true);

    this.Dashboard_Service.getDashboardMetrics().subscribe({
      next: (response_ages) => {
        if (response_ages.success)
        {
          this.ages.set(response_ages.data.age_distribution);
          // console.log(this.ages());
          
          this.genders.set(response_ages.data.gender_distribution);
          // console.log(this.genders());
          
          this.communes.set(response_ages.data.top_communes);
          // console.log(this.communes());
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
