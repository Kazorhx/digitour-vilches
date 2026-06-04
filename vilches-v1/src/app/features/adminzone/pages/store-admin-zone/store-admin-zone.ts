import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminZoneService } from '../../services/admin-zone-service';
import { AdminZoneBridgeService } from '../../services/admin-zone-bridge-service';
import { RequestAdminZone } from '../../requests/requestadminzone';
import { effect } from '@angular/core';

declare var bootstrap: any;

@Component({
  selector: 'app-store-admin-zone',
  imports: [ReactiveFormsModule],
  templateUrl: './store-admin-zone.html',
  styleUrl: './store-admin-zone.css',
})
export class StoreAdminZone {
  
  private Route_To_Index = inject(Router);
  private Form_Builder = inject(FormBuilder);
  private Bridge_Store = inject(AdminZoneBridgeService);
  private Admin_Zone_Service_Store = inject(AdminZoneService);

  Form_Admin!: FormGroup;
  currentUserId: number | null = null;

  modo_edit = false;
  
  constructor()
  {
    effect(() => {
      const user = this.Bridge_Store.Selected_User();

      if (user)
      {
        this.modo_edit = true;

        this.currentUserId = user.id;

        this.Form_Admin.patchValue({
          name: user.name,
          phone: user.phone,
          email: user.email,
          password: '' // NUNCA SE DEBE CARGAR LA CONTRASEÑA
        });
      }
    });
  }

  ngOnInit()
  {
    
    this.Form_Admin = this.Form_Builder.group({
      // name: ['', Validators.required],
      // phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // password: ['', Validators.required],
    });
  }
  
  LoadEdition(): void
  {
    this.modo_edit = true;
  }
  
  CancelForm(): void
  {
    this.Bridge_Store.TriggerCancel();
  }
  
  create(): void
  {
    if (this.Form_Admin.invalid)
    {
      return;
    }

    // const formValue = this.Form_Admin.value;

    // const request: RequestAdminZone = {
    //   // name: formValue.name,
    //   // role_id: 2,
    //   // phone: formValue.phone,
    //   email: formValue.email,
    //   // password: formValue.password
    // };

    this.Admin_Zone_Service_Store.createUser(this.Form_Admin.getRawValue()).subscribe({
      next: (response) => {

        if (response.success)
        {
          this.Bridge_Store.TriggerSuccess(response.message);
          // console.log(response);

          const modalElement = document.getElementById('exampleModalScrollable');
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal.hide();

          // limpiar form
          this.Form_Admin.reset();
        }
      },
      error: (err) => {
        const modalElement = document.getElementById('exampleModalScrollable');
        const modal = bootstrap.Modal.getInstance(modalElement);
        modal.hide();
        
        console.log(err);
      }
    });
  }

  /*edit(): void
  {
    if (this.Form_Admin.invalid || this.currentUserId === null)
    {
      return;
    }

    const formValue = this.Form_Admin.value;

    const request: Partial<RequestAdminZone> = {
      // name: formValue.name,
      // role_id: 2,
      // phone: formValue.phone,
      email: formValue.email,
      password: formValue.password
    };

    this.Admin_Zone_Service_Store.updateUser(this.currentUserId, request)
      .subscribe({
        next: (response) => {

          if (response.success)
          {

            this.Bridge_Store.TriggerSuccess('Administrador Actualizado!');

            // Cerrar Modal
            const modalElement = document.getElementById('exampleModalScrollable');
            const modal = bootstrap.Modal.getInstance(modalElement);
            modal.hide();

            // RESETEAR FORMULARIO
            this.Form_Admin.reset();

            // RESETEAR MODO EDICIÓN
            this.modo_edit = false;

            // LIMPIAR ID ADMIN SELECCIONADO
            this.currentUserId = null;
          }
        },
        error: (err) => {
          console.log(err);
        }
      });
  }*/
}
