import { Component, signal } from '@angular/core';
import { AdminZoneService } from '../../../features/adminzone/services/admin-zone-service';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminAutenticated } from '../../../core/models/auth.model';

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

  public user_login = signal<AdminAutenticated | null>(null);
  public user_login_id = signal<number>(0);

  Form_Group_Perfil_Admin!: FormGroup;

  ngOnInit(): void
  {
    // this.user = this.authService.loadUser();
    
    this.Form_Group_Perfil_Admin = this.Form_Builder_Admin_Zone.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
    });

    this.authService.getUserAutenticated().subscribe({
      next: (get_user_login) => {
        this.user_login.set(get_user_login.data);
        this.user_login_id.set(get_user_login.data.user.id);

        // console.log(this.user_login());
        // console.log(this.user_login_id());
        
        this.Form_Group_Perfil_Admin.patchValue({
          name: this.user_login()?.user.name,
          phone: this.user_login()?.user.phone,
          email: this.user_login()?.user.email,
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
    this.Admin_Zone_Service.updateUser(this.user_login_id(), this.Form_Group_Perfil_Admin.value).subscribe({
      next: (put_perfil_admin) => {
        if (put_perfil_admin.success === true)
        {
          this.modo_edit = false;
          // console.log(put_perfil_admin);
          // console.log(this.user_login_id());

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
