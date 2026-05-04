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

  private cambioService = inject(CambioContrasenaAdminService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  constructor() {
    this.Form_Group_Cambio = this.fb.group({
      contrasena: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    this.token_seguro = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token_seguro) {
      alert('Error: El enlace de recuperación es inválido o ha expirado.');
    }
  }

  cambiarContrasenaAdmin(): void {
    if (this.Form_Group_Cambio.invalid || !this.token_seguro) {
      this.Form_Group_Cambio.markAllAsTouched();
      return;
    }

    const nuevaContrasena = this.Form_Group_Cambio.get('contrasena')?.value;

    this.cambioService.updateContrasena(this.token_seguro, nuevaContrasena).subscribe({
      next: () => {
        alert('¡Contraseña actualizada con éxito!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Error en la petición POST:', err);
        alert('No se pudo restablecer la contraseña. Intente nuevamente.');
      }
    });
  }
}