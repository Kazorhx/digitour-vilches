import { Component, signal } from '@angular/core';
import { AdminZoneService } from '../../../features/adminzone/services/admin-zone-service';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ResponseAdminBusiness, ResponseRows } from '../../../features/adminzone/responses/responseadminbusiness';

@Component({
  selector: 'app-perfil-admin',
  imports: [ReactiveFormsModule],
  templateUrl: './perfil-admin.html',
  styleUrl: './perfil-admin.css',
})
export class PerfilAdmin {

  modo_edit = false;

  private Admin_Zone_Service = inject(AdminZoneService);
  private Form_Builder_Admin_Zone = inject(FormBuilder);
  private authService = inject(Auth);
  
  public user: any;

  public user_login = signal<ResponseRows | null>(null);

  Form_Group_Perfil_Admin!: FormGroup;

  ngOnInit(): void
  {
    this.user = this.authService.loadUser();
    
    this.Form_Group_Perfil_Admin = this.Form_Builder_Admin_Zone.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
    });

    this.Admin_Zone_Service.getUsersById(this.user.id).subscribe({
      next: (get_user_login) => {
        this.user_login.set(get_user_login.data);
        
        this.Form_Group_Perfil_Admin.patchValue({
          name: this.user_login()?.name,
          phone: this.user_login()?.phone,
          email: this.user_login()?.email,
        });
      },
      error: (error_get_user_login) => {
        console.log(error_get_user_login);
      }
    });

    if (this.modo_edit === false)
    {
      this.Form_Group_Perfil_Admin.get('name')?.disable();
      this.Form_Group_Perfil_Admin.get('phone')?.disable();
      this.Form_Group_Perfil_Admin.get('email')?.disable();
    }
  }

  LoadForm(): void
  {
    this.modo_edit = true;

    this.Form_Group_Perfil_Admin.get('name')?.enable();
    this.Form_Group_Perfil_Admin.get('phone')?.enable();
    this.Form_Group_Perfil_Admin.get('email')?.enable();
  }

  Edit(): void
  {
    this.Admin_Zone_Service.updateUser(this.user.id, this.Form_Group_Perfil_Admin.value).subscribe({
      next: (put_perfil_admin) => {
        if (put_perfil_admin.success === true)
        {
          this.modo_edit = false;
          console.log(put_perfil_admin);

          this.ngOnInit();
        }
        else
        {
          console.log(put_perfil_admin);
        }
      },
      error: (error_put_perfil_admin) => { console.log(error_put_perfil_admin); }
    });
  }
  
  EditCancel()
  {
    this.modo_edit = false;

    this.Form_Group_Perfil_Admin.get('name')?.disable();
    this.Form_Group_Perfil_Admin.get('phone')?.disable();
    this.Form_Group_Perfil_Admin.get('email')?.disable();

    this.ngOnInit();
  }
}
