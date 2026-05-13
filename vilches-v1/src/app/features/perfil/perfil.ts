import { Component, OnInit, signal, inject, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PerfilService } from './services/perfil-services';
import { PerfilModel } from './models/perfil.model';
import { PerfilMovimientos } from './models/perfil-movimientos';
import { PerfilComunas } from './models/perfil-comunas';
import { User } from './models/perfil.model';
import { Auth } from '../../core/services/auth';
import { finalize } from 'rxjs';
import DataTable from 'datatables.net-bs5';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QRCodeComponent],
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
  public movimientosTabla = signal<PerfilMovimientos | null>(null);
  public comunas = signal<PerfilComunas[] | null>(null);
  public eventos = signal<any[]>([]);
  public perfilModel = signal<PerfilModel | null>(null);

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  public successMessage = signal<string | null>(null);


  public qrImagenUrl = 'assets/images/qr-default.png';
  public formPerfil!: FormGroup;

  constructor() {

    this.formPerfil = this.fb.group({
      nickname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      birth_year: [''],
      commune_id: [''],
      gender: ['']
    });

    // EFECTO: Cuando el usuario cargue, rellenamos el formulario automáticamente
    effect(() => {
      const movimientos = this.movimientosTabla();
      if (movimientos && movimientos.rows.length > 0) {
        setTimeout(() => {
          this.initTable();
        }, 50);
      }
    });

    effect(() => {
      const get_user = this.perfilModel()?.user;
      const listaComunas = this.comunas();

      if (get_user && listaComunas) {
        this.formPerfil.patchValue({
          nickname: get_user.nickname,
          email: get_user.email,
          phone: get_user.phone,
          birth_year: get_user.birth_year,
          commune_id: get_user.commune_id ? Number(get_user.commune_id) : '',
          gender: get_user.gender
        }, { emitEvent: false });
      }
    });
  }

  ngOnInit(): void {
    const touristData = this.authService.getTourist()();
    const id = touristData?.id;

    if (id) {
      this.loadUserProfile(id);
      this.loadMovimientos();
      this.loadComunas();
    } else {
      this.errorMessage.set('Sesión no válida.');
    }
  }

  loadUserProfile(id: number): void {
    this.isLoading.set(true);
    this.perfilService.getPerfil(id)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) this.perfilModel.set(response.data);
        },
        error: () => this.errorMessage.set('Error al cargar perfil.')
      });
  }

  loadComunas(): void {
    this.perfilService.getComunas().subscribe({
      next: (response) => {
        if (response.success) {
          this.comunas.set(response.data);
        }
      },
      error: (err) => {
        console.error('Error cargando comunas:', err);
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
    if (!code) return;

    const qrElement = document.querySelector('qrcode canvas') as HTMLCanvasElement;

    if (qrElement) {
      const url = qrElement.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `QR_Usuario_${code}.png`;
      link.click();
    } else {
      console.warn('Para descargar fácilmente, asegúrate de usar [elementType]="\'canvas\'"');
    }
  }

  guardarCambios() {
    if (this.formPerfil.invalid || !this.perfilModel()) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Aseguramos que commune_id sea número antes de enviar si es necesario
    const formValues = { ...this.formPerfil.value };
    if (formValues.commune_id) formValues.commune_id = Number(formValues.commune_id);

    const modeloActualizado: PerfilModel = {
      ...this.perfilModel()!,
      user: {
        ...this.perfilModel()!.user,
        ...formValues
      }
    };

    this.perfilService.updatePerfil(modeloActualizado)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (update_perfil) => {
          if (update_perfil.success) {
            this.perfilModel.set(update_perfil.data);
            this.successMessage.set('¡Información actualizada con éxito!');
            setTimeout(() => this.successMessage.set(null), 3000);
            // Ya no necesitas window.location.reload(), los signals harán la magia
          }
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
          this.errorMessage.set('No se pudo guardar la información.');
        }
      });
  }

  loadMovimientos(): void {
    this.perfilService.getMovements().subscribe({
      next: (res) => {
        if (res.success) this.movimientosTabla.set(res.data);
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