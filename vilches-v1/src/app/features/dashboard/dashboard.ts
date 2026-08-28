import { Component, AfterViewInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import DataTable from 'datatables.net-bs5';
import DataTablesCore from 'datatables.net';
// import DataTables from 'datatables.net';
import { Inject, inject } from '@angular/core';
import { DashboardService } from './services/dashboard-service';
import { MetricsDashboard, DashboardAges, DashboardGenders, DashboardCommunes, DashboardBusinessColumns, DashboardBusinessRows, PointsAssignmentsColumns, PointsAssignmentsRows } from './models/dashboard.model';
import { effect } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  private Dashboard_Service = inject(DashboardService);
  private dataTable: any;

  public MetricsDashboard = signal<MetricsDashboard | null>(null);
  public ages = signal<DashboardAges[]>([]);
  public genders = signal<DashboardGenders[]>([]);
  public communes = signal<DashboardCommunes[]>([]);

  public columns_business = signal<DashboardBusinessColumns[]>([]);
  public rows_business = signal<DashboardBusinessRows[]>([]);

  public columns_points_assignments = signal<PointsAssignmentsColumns[]>([]);
  public rows_points_assignments = signal<PointsAssignmentsRows[]>([]);

  public Metrics_Ages_is_Loading = signal<boolean>(true);
  public Metrics_Genders_is_Loading = signal<boolean>(true);
  public Metrics_Communes_is_Loading = signal<boolean>(true);
  public DashboardBusiness_is_Loading = signal<boolean>(true);
  public PointsAssignments_is_Loading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  
  constructor()
  {
    effect(() => {
      const users_rows = this.rows_business();

      if (users_rows.length > 0)
      {
        setTimeout(() => {
          this.initTable();
        }, 0);
      }
    });

    effect(() => {
      const points_rows = this.rows_points_assignments();

      if (points_rows.length > 0)
      {
        setTimeout(() => {
          this.initTablePts();
        }, 0);
      }
    });
  }

  message_role: string = '';

  ngOnInit(): void
  {
    this.loadMetricsDashboard();
    this.loadDashboardBusiness();
    this.loadPointsAssignments();

    this.message_role = history.state.message;

    setTimeout(() => {
      this.message_role = '';
    }, 3000);
  }

  loadMetricsDashboard(): void
  {
    this.Dashboard_Service.getDashboardMetrics().subscribe({
      next: (response_ages) => {
        if (response_ages.success === true)
        {
          this.ages.set(response_ages.data.age_distribution);
          // console.log(this.ages());
          
          this.genders.set(response_ages.data.gender_distribution);
          // console.log(this.genders());
          
          this.communes.set(response_ages.data.top_communes);
          // console.log(this.communes());
          // console.log(response_ages);
          this.Metrics_Ages_is_Loading.set(false);
          this.Metrics_Genders_is_Loading.set(false);
          this.Metrics_Communes_is_Loading.set(false);
        }
        else
        {
          this.errorMessage.set(response_ages.message);
        }

        // this.Metrics_Ages_is_Loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.Metrics_Ages_is_Loading.set(false);
      }
    });
  }

  loadDashboardBusiness(): void
  {
    this.Dashboard_Service.getDashboardBusiness().subscribe({
      next: (get_business_dashboard) => {
        if (get_business_dashboard.success === true)
        {
          this.columns_business.set(get_business_dashboard.data.columns);
          // console.log(this.columns_business());

          this.rows_business.set(get_business_dashboard.data.rows);
          // console.log(this.rows_business());

          this.DashboardBusiness_is_Loading.set(false);
        }
      },
      error: (error_get_business_dashboard) => { console.log(error_get_business_dashboard); },
    });
  }
  
  loadPointsAssignments(): void
  {
    this.Dashboard_Service.getPointAssignments().subscribe({
      next: (get_points_assignments) => {
        if (get_points_assignments.success === true)
        {
          this.columns_points_assignments.set(get_points_assignments.data.columns);
          // console.log(this.columns_points_assignments());

          this.rows_points_assignments.set(get_points_assignments.data.rows);
          // console.log(this.rows_points_assignments());
          this.PointsAssignments_is_Loading.set(false);
        }
      },
      error: (error_get_points_assignments) => { console.log(error_get_points_assignments); },
    });
  }

  initTable() {

    if (this.dataTable)
    {
      this.dataTable.destroy();
    }
    
    if (DataTablesCore.isDataTable('#datatable')) {
      this.dataTable.destroy();
    }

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

      destroy: true,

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

    if (this.dataTable)
    {
      this.dataTable.destroy();
    }

    if (DataTablesCore.isDataTable('#datatable-pts')) {
      this.dataTable.destroy();
    }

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

      destroy: true,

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
