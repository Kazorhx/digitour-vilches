import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CambioContrasenaMappers } from './mappers/cambio-contrasena-mappers';
import { CambioContrasenaService } from './services/cambio-contrasena-services';

@Component({
  selector: 'app-cambio-contrasena',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './cambio-contrasena.html'
})
export class CambioContrasena implements OnInit {
  Form_Group_Cambio: FormGroup;
  token_seguro: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private CambioContrasenaService: CambioContrasenaService,
    private router: Router
  ) {
    this.Form_Group_Cambio = this.fb.group({
      contraseña: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.token_seguro = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token_seguro) {
      console.error('No se encontró un token válido en la URL');
    }
  }

  cambiarContrasena(): void {
    if (this.Form_Group_Cambio.invalid) return;

    this.CambioContrasenaService.updateContrasena(this.token_seguro, this.Form_Group_Cambio.value).subscribe({
      next: (response: any) => {
        alert('Contraseña actualizada con éxito');
        this.router.navigate(['/login']);
      },
      error: (err: any) => {
        console.error('Error al cambiar contraseña', err);
      }
    });
  }
}