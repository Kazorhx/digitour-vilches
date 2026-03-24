import { Component, signal, AfterViewInit } from '@angular/core';
import { AdminZoneService } from '../../services/admin-zone-service';
import { ResponseAdminBusiness } from '../../responses/responseadminbusiness';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import DataTable from 'datatables.net-bs5';
import { StoreAdminZone } from '../store-admin-zone/store-admin-zone';

@Component({
  selector: 'app-index-admin-zone',
  imports: [StoreAdminZone],
  templateUrl: './index-admin-zone.html',
  styleUrl: './index-admin-zone.css',
})
export class IndexAdminZone implements AfterViewInit {

  private Route_To_Form = inject(Router);
  private Admin_Zone_Service = inject(AdminZoneService);

  public users = signal<ResponseAdminBusiness[]>([]);
  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void
  {
    this.loadUsers();
  }

  loadUsers(): void
  {
    this.isLoading.set(true);

    this.Admin_Zone_Service.getUsers().subscribe({
      next: (response) => {
        if (response.success)
        {
          this.users.set(response.data);
        }
        else
        {
          this.errorMessage.set(response.message);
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
  
  /*ToForm(): void
  {
    this.Route_To_Form.navigate(['privatelayout/adminzone/store/']);
  }*/

}
