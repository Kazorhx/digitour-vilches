import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AdminZoneService } from '../../adminzone/services/admin-zone-service';
import { Auth } from '../../../core/services/auth';
import { AdminAutenticated, UserDataAutenticated } from '../../../core/models/auth.model';
import { PerfilService } from '../../perfil/services/perfil-services';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-perfil-negocio',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil-negocio.html',
  styleUrl: './perfil-negocio.css',
})
export class PerfilNegocioComponent implements OnInit {
  modo_edit = false;

  private adminZoneService = inject(AdminZoneService);
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private route = inject(ActivatedRoute);
  private perfilService = inject(PerfilService);

  public user = this.authService.getUser();
  public user_login = signal<AdminAutenticated | null>(null);
  public isLoading = signal<boolean>(false);

  Form_Group_Perfil!: FormGroup;

  Success_Message = signal<string>('');
  Error_Message = signal<string>('');

  ngOnInit(): void {
    this.Form_Group_Perfil = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });

    const get_user_login = this.route.snapshot.data['userlogin'];
    if (get_user_login && get_user_login.data) {
      this.user_login.set(get_user_login.data);
      this.resetFormValues();
    }

    this.disableFormFields();
  }

  private resetFormValues(): void {
    this.Form_Group_Perfil.patchValue({
      name: this.user_login()?.user.name,
      email: this.user_login()?.user.email,
      phone: this.user_login()?.user.phone
    });
  }

  private disableFormFields(): void {
    this.Form_Group_Perfil.get('name')?.disable();
    this.Form_Group_Perfil.get('email')?.disable();
    this.Form_Group_Perfil.get('phone')?.disable();
  }

  private enableFormFields(): void {
    this.Form_Group_Perfil.get('name')?.enable();
    this.Form_Group_Perfil.get('email')?.enable();
    this.Form_Group_Perfil.get('phone')?.enable();
  }

  LoadForm(): void {
    this.modo_edit = true;
    this.enableFormFields();
  }

  EditCancel(): void {
    this.modo_edit = false;
    this.disableFormFields();
    this.resetFormValues();
  }

  enviarCorreoRecuperacion(): void {
    const email = this.user_login()?.user.email;
    
    if (!email) {
      this.Error_Message.set('No se encontró un correo electrónico válido.');
      setTimeout(() => this.Error_Message.set(''), 3000);
      return;
    }

    this.isLoading.set(true);
    this.Error_Message.set('');
    this.Success_Message.set('');

    this.perfilService.CambioContrasena(email)
      .pipe(
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.Success_Message.set(`¡Se ha enviado el correo de recuperación exitosamente a ${email}!`);
            setTimeout(() => this.Success_Message.set(''), 4000);
          } else {
            this.Error_Message.set('Hubo un problema al procesar la solicitud en el servidor.');
            setTimeout(() => this.Error_Message.set(''), 3000);
          }
        },
        error: (err) => {
          console.error("Error al solicitar recuperación de contraseña:", err);
          this.Error_Message.set('No se pudo enviar el correo. Por favor, inténtelo más tarde.');
          setTimeout(() => this.Error_Message.set(''), 3000);
        }
      });
  }

  Edit(): void {
    if (this.Form_Group_Perfil.invalid) {
      this.Error_Message.set('Por favor, completa los campos correctamente.');
      setTimeout(() => this.Error_Message.set(''), 3000);
      return;
    }

    const payload: any = {
      name: this.Form_Group_Perfil.value.name,
      email: this.Form_Group_Perfil.value.email,
      phone: this.Form_Group_Perfil.value.phone
    };

    const userId = this.user()?.id;

    if (!userId) {
      this.Error_Message.set('Error: No se pudo obtener el ID del usuario.');
      return;
    }

    this.adminZoneService.updateUser(userId, payload).subscribe({
      next: (response) => {
        if (response.success === true) {
          this.modo_edit = false;
          this.Success_Message.set(response.message || 'Perfil actualizado con éxito');
          
          setTimeout(() => {
            this.Success_Message.set('');
          }, 3000);

          // Actualizar datos del login
          const userObj = this.user_login()?.user;
          if (userObj) {
            const updatedUserData: UserDataAutenticated = {
              id: userObj.id,
              name: response.data.name,
              email: response.data.email,
              phone: response.data.phone
            };

            this.user_login.set({
              ...this.user_login()!,
              user: updatedUserData
            });
          }

          this.resetFormValues();
          this.disableFormFields();

          // Actualizar localStorage y signal global
          const current_user = this.authService.loadUser();
          const updated_user = {
            ...current_user,
            name: response.data.name,
            email: response.data.email,
            phone: response.data.phone,
          };
          this.authService.setUser(updated_user);

        } else {
          this.Error_Message.set(response.message || 'Ocurrió un error al actualizar.');
          setTimeout(() => this.Error_Message.set(''), 3000);
        }
      },
      error: (error) => {
        console.error(error);
        const errorMsg = error.error?.message || 'Campos incompletos o inválidos.';
        this.Error_Message.set(errorMsg);
        setTimeout(() => this.Error_Message.set(''), 3000);
      }
    });
  }
}
