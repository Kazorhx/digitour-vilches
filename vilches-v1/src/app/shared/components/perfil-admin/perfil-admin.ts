import { Component, effect, signal } from '@angular/core';
import { AdminZoneService } from '../../../features/adminzone/services/admin-zone-service';
import { Auth } from '../../../core/services/auth';
import { Inject, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdminAutenticated, AuthUser } from '../../../core/models/auth.model';
import { ActivatedRoute } from '@angular/router';
import { PerfilService } from '../../../features/perfil/services/perfil-services';
import { finalize } from 'rxjs';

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
  private perfilService = inject(PerfilService);
  
  // public user: any;
  // public user = this.authService.getUser();
  public user_auth_perfil = this.authService.getUserAuthSignal();

  public user_login = signal<AdminAutenticated | null>(null);
  public user_login_id = signal<number>(0);
  public email_user = signal<string>('');

  Form_Group_Perfil_Admin!: FormGroup;

  public isLoading = signal<boolean>(true);
  Success_Message = signal<string>('');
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

    this.email_user.set(this.user_login()?.user.email!);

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
    this.Admin_Zone_Service.updateUser(this.user_auth_perfil()!.id, this.Form_Group_Perfil_Admin.value).subscribe({
      next: (put_perfil_admin) => {
        if (put_perfil_admin.success === true)
        {
          this.modo_edit = false;
          console.log(put_perfil_admin);
          // console.log(this.user_login_id());

          this.Success_Message.set(put_perfil_admin.message);
          
          setTimeout(() => {
            this.Success_Message.set('');
          }, 3000);

          this.Form_Group_Perfil_Admin.patchValue({
            name: put_perfil_admin.data.name,
            email: put_perfil_admin.data.email,
            phone: put_perfil_admin.data.phone,
          });

          const current_user = this.authService.loadUserAuth();

          const updated_user = {
            ...current_user,
            id: put_perfil_admin.data.id,
            name: put_perfil_admin.data.name,
            email: put_perfil_admin.data.email,
            phone: put_perfil_admin.data.phone,
          };

          this.email_user.set(put_perfil_admin.data.email);

          this.authService.setUserAuth(updated_user);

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

  enviarCorreoRecuperacion(): void {
    // console.log(this.user_login()?.user.email)
    // const email = this.user_login()?.user.email;
    
    if (!this.email_user()) {
      this.Error_Message.set('No se encontró un correo electrónico válido.');
      return;
    }

    this.isLoading.set(false);
    this.Error_Message.set('');
    this.Success_Message.set('');

    this.Admin_Zone_Service.forgotPasswordAdmin({email: this.email_user()}).subscribe({
      next: (response) => {
        console.log(response);
        if (response.success) {
          this.Success_Message.set(`¡Se ha enviado el correo de recuperación exitosamente a ${this.email_user()}!`);
          setTimeout(() => this.Success_Message.set(''), 4000);
        } else {
          this.Error_Message.set('Hubo un problema al procesar la solicitud en el servidor.');
        }
      },
      error: (err) => {
        console.error("Error al solicitar recuperación de contraseña:", err);
        this.Error_Message.set('No se pudo enviar el correo. Por favor, inténtelo más tarde.');
      }
    });
  }
}
