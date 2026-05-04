import { Component, OnInit, signal, inject, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PerfilService } from './services/perfil-services';
import { PerfilModel } from './models/perfil.model';
import { User } from './models/perfil.model';
import { Auth } from '../../core/services/auth';
import { finalize } from 'rxjs';
import DataTable from 'datatables.net-bs5';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {

  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);
  private perfilService = inject(PerfilService);
  private route = inject(ActivatedRoute);

  private dataTable: any;


  public user = signal<User | null>(null);
  public movimientosPuntos = signal<any[]>([]);
  public eventos = signal<any[]>([]);
  public perfilModel = signal<PerfilModel | null>(null);

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  public successMessage = signal<string | null>(null);


  public qrImagenUrl = 'assets/images/qr-default.png';
  public formPerfil!: FormGroup;
  public comunasDisponibles = ['Santiago', 'Valparaíso', 'Concepción', 'La Serena'];

  constructor() {

    this.formPerfil = this.fb.group({
      nickname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      birth_year: [''],
      commune: [''],
      gender: ['']
    });

    // EFECTO: Cuando el usuario cargue, rellenamos el formulario automáticamente
    effect(() => {
      const data = this.user();
      if (data) {
        this.formPerfil.patchValue({
          nickname: data.nickname,
          email: data.email,
          phone: data.phone,
          birth_year: data.birth_year,
          commune: data.commune,
          gender: data.gender
        });
      }
    });

    effect(() => {
      const movimientos = this.movimientosPuntos();
      if (movimientos.length >= 0) {
        setTimeout(() => {
          this.initTable();
        }, 0);
      }
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.perfilService.getPerfil()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.perfilModel.set(response.data);
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (err) => {
          console.error('Error cargando perfil:', err);
          this.errorMessage.set('Error crítico al conectar con el servidor.');
        }
      });
  }

  copiarCodigo(): void {
    const code = this.perfilModel()?.user?.code;
    if (code) {
      navigator.clipboard.writeText(code).then(() => {
        this.successMessage.set('¡Código copiado al portapapeles!');
        setTimeout(() => this.successMessage.set(null), 3000);
      });
    }
  }

  descargarQR(): void {
    const code = this.perfilModel()?.user?.code;
    if (!this.qrImagenUrl || !code) return;

    fetch(this.qrImagenUrl)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `QR_Usuario_${code}.png`;
        link.click();
        window.URL.revokeObjectURL(url);
      });
  }

  guardarCambios(): void {
    if (this.formPerfil.invalid) return;

    this.isLoading.set(true);

    // Llamamos al servicio de actualización (debes tener este método en tu PerfilService)
    this.perfilService.updatePerfil(this.formPerfil.value)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (res) => {
          if (res.success) {
            // Actualizamos la señal local para que el HTML se refresque solo
            this.perfilModel.set({ ...this.perfilModel(), ...this.formPerfil.value });

            // Cerrar el modal (opcional, usando data-bs-dismiss en el botón o via JS)
            alert('Información actualizada correctamente');
          }
        },
        error: (err) => {
          this.errorMessage.set('No se pudo actualizar la información.');
        }
      });
  }

  enviarCorreoRecuperacion(): void {
    const email = this.perfilModel()?.user?.email;
    if (email) {
      this.successMessage.set(`Correo de recuperación enviado a ${email}`);
      setTimeout(() => this.successMessage.set(null), 4000);
    }
  }

  initTable(): void {
    if (this.dataTable) {
      this.dataTable.destroy();
    }

    this.dataTable = new DataTable('#puntosTable', {
      paging: true,
      searching: true,
      ordering: true,
      pageLength: 5,
      lengthMenu: [[5, 10, 25, -1], [5, 10, 25, "Todos"]],
      language: {
        search: "Buscar:",
        lengthMenu: "Mostrar _MENU_ registros",
        info: "Mostrando _START_ a _END_ de _TOTAL_ movimientos",
        paginate: {
          next: "Siguiente",
          previous: "Anterior"
        }
      }
    });
  }
}