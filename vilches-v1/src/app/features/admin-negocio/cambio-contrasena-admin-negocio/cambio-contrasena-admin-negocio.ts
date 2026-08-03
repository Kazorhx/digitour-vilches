import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CambioContrasenaAdminService } from './services/cambio-contrasena-admin-services';

@Component({
  selector: 'app-cambio-contrasena-admin-negocio',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './cambio-contrasena-admin-negocio.html',
  styleUrl: './cambio-contrasena-admin-negocio.css',
})
export class CambioContrasenaAdminNegocio implements OnInit {
  Form_Group_Cambio: FormGroup;
  token_seguro: string = '';
  mostrarAlert: boolean = false;
  errorMessage: string | null = null;

  constructor(
      private fb: FormBuilder,
      private route: ActivatedRoute,
      private cambioContrasenaAdminService: CambioContrasenaAdminService,
      private router: Router
    ) {
      this.Form_Group_Cambio = this.fb.group({
        password: ['', [Validators.required, Validators.minLength(6)]]
      });
    }

  ngOnInit(): void {
    this.token_seguro = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token_seguro) {
      this.errorMessage = 'Error: El enlace de recuperación no incluye un token válido.';
      console.error('No se encontró el query parameter "token" en la URL');
    }
  }

  cambiarContrasena(): void {
    this.errorMessage = null;

    if (this.Form_Group_Cambio.invalid) {
      this.errorMessage = 'Por favor, ingresa una contraseña válida (mínimo 6 caracteres).';
      return;
    }

    if (!this.token_seguro) {
      this.errorMessage = 'No se puede procesar la solicitud porque falta el token de seguridad.';
      return;
    }

    const nuevaPassword = this.Form_Group_Cambio.value.password;

    this.cambioContrasenaAdminService.updateContrasenaAdmin(this.token_seguro, nuevaPassword).subscribe({
      next: (response) => {
        this.mostrarAlert = true; 
        
        this.Form_Group_Cambio.disable(); 

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 3000);
      },
      error: (err) => {
        console.error('Error en el servidor al cambiar contraseña', err);
        this.errorMessage = 'Ocurrió un error al actualizar la contraseña. Inténtalo de nuevo.';
      }
    });
  }
}