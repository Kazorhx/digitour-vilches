import { Component, signal } from '@angular/core';
import { AdminZoneService } from '../../../features/adminzone/services/admin-zone-service';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminAutenticated } from '../../../core/models/auth.model';
import { ActivatedRoute } from '@angular/router';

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
  private Activated_Route = inject(ActivatedRoute);
  
  // public user: any;
  public user = this.authService.getUser();

  public user_login = signal<AdminAutenticated | null>(null);
  public user_login_id = signal<number>(0);

  Form_Group_Perfil_Admin!: FormGroup;

  Success_Message = '';
  Error_Message = signal<string>('');

  ngOnInit(): void
  {
    
    this.Form_Group_Perfil_Admin = this.Form_Builder_Admin_Zone.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

    const get_user_login = this.Activated_Route.snapshot.data['userlogin'];
    this.user_login.set(get_user_login.data);

    this.Form_Group_Perfil_Admin.patchValue({
      name: this.user_login()?.user.name,
      email: this.user_login()?.user.email,
      phone: this.user_login()?.user.phone,
    });

    // this.authService.getUserAutenticated(this.user.id).subscribe({
    //   next: (get_user_login) => {
    //     this.user_login.set(get_user_login.data);
    //     this.user_login_id.set(get_user_login.data.user.id);

    //     // console.log(this.user_login());
    //     // console.log(this.user_login_id());
        
    //   },
    //   error: (error_get_user_login) => {
    //     console.log(error_get_user_login);
    //   }
    // });

    if (this.modo_edit === false)
    {
      this.Form_Group_Perfil_Admin.get('name')?.disable();
      this.Form_Group_Perfil_Admin.get('email')?.disable();
      this.Form_Group_Perfil_Admin.get('phone')?.disable();
    }
  }

  LoadForm(): void
  {
    this.modo_edit = true;

    this.Form_Group_Perfil_Admin.get('name')?.enable();
    this.Form_Group_Perfil_Admin.get('email')?.enable();
    this.Form_Group_Perfil_Admin.get('phone')?.enable();
  }

  Edit(): void
  {
    this.Admin_Zone_Service.updateUser(this.user().id, this.Form_Group_Perfil_Admin.value).subscribe({
      next: (put_perfil_admin) => {
        if (put_perfil_admin.success === true)
        {
          this.modo_edit = false;
          console.log(put_perfil_admin);
          // console.log(this.user_login_id());

          this.Success_Message = put_perfil_admin.message;
          
          setTimeout(() => {
            this.Success_Message = '';
          }, 3000);

          this.Form_Group_Perfil_Admin.patchValue({
            name: put_perfil_admin.data.name,
            email: put_perfil_admin.data.email,
            phone: put_perfil_admin.data.phone,
          });

          const current_user = this.authService.loadUser();

          const updated_user = {
            ...current_user,
            name: put_perfil_admin.data.name,
            email: put_perfil_admin.data.email,
            phone: put_perfil_admin.data.phone,
          };

          this.authService.setUser(updated_user);

          this.Form_Group_Perfil_Admin.get('name')?.disable();
          this.Form_Group_Perfil_Admin.get('email')?.disable();
          this.Form_Group_Perfil_Admin.get('phone')?.disable();

          // this.ngOnInit();
        }
        else
        {
          console.log(put_perfil_admin);

          this.Error_Message.set(put_perfil_admin.message);
          
          setTimeout(() => {
            this.Error_Message.set('');
          }, 3000);
        }
      },
      error: (error_put_perfil_admin) => {
        this.Error_Message.set(error_put_perfil_admin.error?.message + '! Campos incompletos o inválidos');
        setTimeout(() => {
          this.Error_Message.set('');
        }, 3000);
        
        console.log(error_put_perfil_admin); 
      }
    });
  }
  
  EditCancel()
  {
    this.modo_edit = false;

    this.Form_Group_Perfil_Admin.get('name')?.disable();
    this.Form_Group_Perfil_Admin.get('email')?.disable();
    this.Form_Group_Perfil_Admin.get('phone')?.disable();

    this.ngOnInit();
  }
}
