import { Component, signal, AfterViewInit } from '@angular/core';
import { AdminZoneService } from '../../services/admin-zone-service';
import { AdminZoneBridgeService } from '../../services/admin-zone-bridge-service';
import { Columns, Rows } from '../../models/adminzone';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import DataTable from 'datatables.net-bs5';
import { StoreAdminZone } from '../store-admin-zone/store-admin-zone';
import { effect } from '@angular/core';

@Component({
  selector: 'app-index-admin-zone',
  imports: [StoreAdminZone],
  templateUrl: './index-admin-zone.html',
  styleUrl: './index-admin-zone.css',
})
export class IndexAdminZone{

  private Route_To_Form = inject(Router);
  private Admin_Zone_Service = inject(AdminZoneService);
  private Bridge_Index = inject(AdminZoneBridgeService);
  private dataTable: any;

  public users_columns = signal<Columns[]>([]);
  public users_rows = signal<Rows[]>([]);
  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  public user = signal<Rows | null>(null); // SEÑAL PARA EL GET BY ID....
  public userToDelete = signal<number | null>(null);

  modo_edit = false;

  Success_Message = ''; //Administrador Registrado / Actualizado / Eliminado
  Delete_Message = '';
  Cancel_Message = ''; //Acción Desecha no se ha realizado ninguna acción!

  constructor()
  {
    // EFECTO PARA LA OPCIÓN DE CANCELAR
    effect(() => {
      if (this.Bridge_Index.Cancel_Action())
      {
        this.CancelAction();

        this.Bridge_Index.ResetCancel();
      }
    });

    // EFECTO PARA INSERTAR EN EL FORM
    effect(() => {
      const message = this.Bridge_Index.Success_Action();

      if (message)
      {
        this.Success_Message = message; // Mensaje que devuelve la API

        setTimeout(() => {
          this.Success_Message = '';
        }, 3000);

        this.Bridge_Index.ResetSuccess();
      }
    });

    effect(() => {
      const users_rows = this.users_rows();

      if (users_rows.length > 0)
      {
        setTimeout(() => {
          this.initTable();
        }, 0);
      }
    });
  }

  ngOnInit(): void
  {
    this.loadUsers();
  }

  LoadEditionEvent(user: Rows): void
  {
    this.modo_edit = true;
    
    this.Bridge_Index.TriggerEdit(user);
  }

  CancelAction(): void
  {
    this.Cancel_Message = 'Acción Cancelada no se ha realizado ninguna acción!';
    setTimeout(() => {
      this.Cancel_Message = '';
    }, 4000);
  }
  
  DetailsUser(id: number): void
  {
    this.Admin_Zone_Service.getUsersById(id).subscribe({
      next: (getid_response) => {

        if (getid_response.success)
        {
          this.user.set(getid_response.data);
        }
        else
        {
          this.errorMessage.set(getid_response.message);
        }
      },
      error: (getid_response_error) => {
        console.log(getid_response_error);
      }
    });
  }
  
  loadUsers(): void
  {
    this.isLoading.set(true);
    
    this.Admin_Zone_Service.getUsers().subscribe({
      next: (response) => {
        if (response.success)
          {
            this.users_rows.set(response.data.rows);
            this.users_columns.set(response.data.columns);
            // console.log(this.users_rows());
            // console.log(this.users_columns());
            // this.Success_Message = 'Administradores Listados';
            // setTimeout(() => {
            //   this.Success_Message = '';
            // }, 4000);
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

  SetUserToDelete(id: number): void
  {
    this.userToDelete.set(id); // rápido y funcional
  }
  
  ConfirmDeleteUser(id: number): void
  {
    this.Admin_Zone_Service.deleteUser(id).subscribe({
      next: (response_delete) => {
        
        if (response_delete.success)
        {
          this.Delete_Message = 'Administrador Eliminado!';
          setTimeout(() => {
            this.Delete_Message = '';
          }, 4000);

          this.loadUsers();
        }
        else
        {
          this.errorMessage.set(response_delete.message);
        }
      },
      error: (response_delete_error) => {
        console.log(response_delete_error);
      }
    });
  }
  
  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     this.initTable();
  //   }, 200); // evita errores de render
  // }

  initTable() {

    if (this.dataTable)
    {
      this.dataTable.destroy();
    }
    
    this.dataTable = new DataTable('#datatable', {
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
        /*this.api().columns().every(function () {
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
        });*/
      }
    });
  }
  
  /*ToForm(): void
  {
    this.Route_To_Form.navigate(['privatelayout/adminzone/store/']);
  }*/

}
