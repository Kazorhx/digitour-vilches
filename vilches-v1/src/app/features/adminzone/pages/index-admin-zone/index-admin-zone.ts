import { Component, signal, AfterViewInit } from '@angular/core';
import { AdminZoneService } from '../../services/admin-zone-service';
import { AdminZoneBridgeService } from '../../services/admin-zone-bridge-service';
import { Columns, Rows, RowsDetails, Statuses } from '../../models/adminzone';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import DataTable from 'datatables.net-bs5';
import DataTablesCore from 'datatables.net';
import { StoreAdminZone } from '../store-admin-zone/store-admin-zone';
import { effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-index-admin-zone',
  imports: [StoreAdminZone, ReactiveFormsModule],
  templateUrl: './index-admin-zone.html',
  styleUrl: './index-admin-zone.css',
})
export class IndexAdminZone{

  private Route_To_Form = inject(Router);
  private Admin_Zone_Service = inject(AdminZoneService);
  private Bridge_Index = inject(AdminZoneBridgeService);
  private Form_Builder_Admin_Business = inject(FormBuilder);
  private dataTable: any;

  public users_columns = signal<Columns[]>([]);
  public users_rows = signal<Rows[]>([]);
  public Socios_isLoading = signal<boolean>(true);
  public Details_Socios_isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  public user = signal<RowsDetails | null>(null); // SEÑAL PARA EL GET BY ID....
  public statuses = signal<Statuses[]>([]);
  public userToDelete = signal<number | null>(null);
  public user_id = signal<number>(0);

  modo_edit = false;
  Form_Group_Admin_Business!: FormGroup;

  Success_Message = ''; //Administrador Registrado / Actualizado / Eliminado
  Delete_Message = '';
  Cancel_Message = ''; //Acción Desecha no se ha realizado ninguna acción!
  
  Error_Message = signal<string>('');

  constructor()
  {
    // EFECTO PARA LA OPCIÓN DE CANCELAR
    // effect(() => {
    //   if (this.Bridge_Index.Cancel_Action())
    //   {
    //     this.CancelAction();

    //     this.Bridge_Index.ResetCancel();
    //   }
    // });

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

    this.Form_Group_Admin_Business = this.Form_Builder_Admin_Business.group({
      name: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      status_id: ['', [Validators.required]],
    });
  }

  LoadEditionEvent(user: Rows): void
  {
    this.modo_edit = true;
    
    this.Bridge_Index.TriggerEdit(user);
  }
  
  ResetDetailsUser(): void
  {
    this.user.set(null);
    this.Details_Socios_isLoading.set(true);
  }
  
  DetailsUser(id: number): void
  {
    this.Admin_Zone_Service.getUsersById(id).subscribe({
      next: (getid_response) => {

        if (getid_response.success)
        {
          // console.log(getid_response);
          this.user.set(getid_response.data);
          this.Details_Socios_isLoading.set(false);
        }
        else
        {
          this.errorMessage.set(getid_response.message);
        }
      },
      error: (getid_response_error) => {
        console.log(getid_response_error);

        this.Details_Socios_isLoading.set(false);

        const modalElement = document.getElementById('exampleModalCenter');

        if (modalElement) {
          const modalInstance =
            bootstrap.Modal.getInstance(modalElement) ||
            new bootstrap.Modal(modalElement);

          modalInstance.hide();
        }

        // Limpieza completa del body
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('padding-right');

        // Eliminar backdrop
        document
          .querySelectorAll('.modal-backdrop')
          .forEach(backdrop => backdrop.remove());
        
      }
    });
  }
  
  loadUsers(): void
  {
    this.Socios_isLoading.set(true);
    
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
          this.Socios_isLoading.set(false);
        }
        else
        {
          this.errorMessage.set(response.message);
        }
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.Socios_isLoading.set(false);
      }
    });
  }

  loadFormAdminBusiness(id: number): void
  {
    
    this.Admin_Zone_Service.getUsersById(id).subscribe({
      next: (getid_response) => {
        
        if (getid_response.success)
          {
          this.user.set(getid_response.data);
          this.user_id.set(getid_response.data.id);

          this.Form_Group_Admin_Business.patchValue({
            name: this.user()?.name,
            phone: this.user()?.phone,
            email: this.user()?.email,
            status_id: this.user()?.status_id,
          });
        }
        else
          {
            this.errorMessage.set(getid_response.message);
          }
        },
      error: (getid_response_error) => {
        console.log(getid_response_error);
        
        const modalElement = document.getElementById('exampleModalScrollableEdit');

        if (modalElement) {
          const modalInstance =
            bootstrap.Modal.getInstance(modalElement) ||
            new bootstrap.Modal(modalElement);

          modalInstance.hide();
        }

        // Limpieza completa del body
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('overflow');
        document.body.style.removeProperty('padding-right');

        // Eliminar backdrop
        document
          .querySelectorAll('.modal-backdrop')
          .forEach(backdrop => backdrop.remove());
        
      }
    });

    this.Admin_Zone_Service.getStatuses().subscribe({
      next: (get_statuses) => {
        if (get_statuses.success === true)
        {
          this.statuses.set(get_statuses.data);
          // console.log(get_statuses);
        }
      },
      error: (error_get_statuses) => { console.log(error_get_statuses); },
    });
  }

  edit(): void
  {
    this.Admin_Zone_Service.UpdateAdminBusiness(this.user_id(), this.Form_Group_Admin_Business.getRawValue()).subscribe({
      next: (patch_admin_business) => {
        if (patch_admin_business.success === true)
        {
          console.log(patch_admin_business);

          const modalElement = document.getElementById('exampleModalScrollableEdit');
          if (modalElement) {
            const modalInstance = bootstrap.Modal.getInstance(modalElement)
            || new bootstrap.Modal(modalElement);
            modalInstance.hide();
          }

          document.body.classList.remove('modal-open');
          const backdrops = document.getElementsByClassName('modal-backdrop');
          while (backdrops.length > 0) {
            backdrops[0].remove();
          }

          this.Success_Message = patch_admin_business.message;
          setTimeout(() => {
            this.Success_Message = '';
          }, 3000);
          
          this.loadUsers();

          this.Form_Group_Admin_Business.reset();
        }
        else
        {
          console.log(this.user_id());
        }
      },
      error: (error_patch_admin_business) => {

        this.Error_Message.set(error_patch_admin_business.error?.message + '! campos incompletos o inválidos');

        setTimeout(() => {
          this.Error_Message.set('');
        }, 3000);

        console.log(error_patch_admin_business); 
      },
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

  initTable() {

    if (this.dataTable)
    {
      this.dataTable.destroy();
    }

    if (DataTablesCore.isDataTable('#datatable')) {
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
          if (index === 5) {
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
