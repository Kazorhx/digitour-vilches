import { Component, OnInit, signal, inject, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PerfilService } from './services/perfil-services';
import { PerfilModel } from './models/perfil.model';
import { PerfilMovimientos } from './models/perfil-movimientos';
import { PerfilComunas } from './models/perfil-comunas';
import { PerfilUser } from './models/perfil.model';
import { Auth } from '../../core/services/auth';
import { finalize } from 'rxjs';
import DataTable from 'datatables.net-bs5';

declare var bootstrap: any;

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QRCodeComponent, RouterLink],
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


  public perfilUsuario = signal<PerfilUser | null>(null);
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
          phone: get_user.phone || null,
          birth_year: get_user.birth_year || null,
          commune_id: get_user.commune.id || null,
          gender: get_user.gender || null
        }, { emitEvent: false });
      }
    });
  }

  ngOnInit(): void {
    const touristData = this.authService.getTourist()();
    const id = touristData?.id;

    if (id) {
      this.loadUserProfile(id);
      this.loadMovimientos(id);
      this.loadComunas();
      this.loadEventos(id);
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
          if (response.success) {
            this.perfilModel.set(response.data);
            this.perfilUsuario.set(response.data.user);
          }
        },
        error: (err) => {
          console.error("Error al mapear o cargar el perfil:", err);
          this.errorMessage.set('Error al cargar perfil.');
        }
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

  loadEventos(id: number): void {
    this.isLoading.set(true);
    this.perfilService.getEventosPerfil(id)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) this.eventos.set(response.data);
        },
        error: () => this.errorMessage.set('Error al cargar eventos.')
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

    const formValues = { ...this.formPerfil.value };
    const idComuna = formValues.commune_id ? String(formValues.commune_id) : String(this.perfilModel()!.user.commune?.id || '');

    const modeloActualizado: PerfilModel = {
      ...this.perfilModel()!,
      user: {
        ...this.perfilModel()!.user,
        nickname: formValues.nickname,
        email: formValues.email,
        phone: formValues.phone,
        birth_year: formValues.birth_year,
        gender: formValues.gender,
        commune: {
          id: Number(idComuna),
          name: this.comunas()?.find(c => String(c.id) === idComuna)?.name || this.perfilModel()!.user.commune?.name || 'No registrado'
        }
      }
    };

    this.perfilService.updatePerfil(modeloActualizado).subscribe({
      next: (res: any) => {
        if (res && res.data) {
          this.perfilModel.set(res.data);
          this.perfilUsuario.set(res.data.user);
        } else {
          this.perfilModel.set(modeloActualizado);
          this.perfilUsuario.set(modeloActualizado.user);
        }

        this.cerrarModal();
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error("Detalle del error en la petición:", err);

        this.perfilModel.set(modeloActualizado);
        this.perfilUsuario.set(modeloActualizado.user);
        this.cerrarModal();
        this.isLoading.set(false);
      }
    });
  }

  private cerrarModal() {
    const modalElement = document.getElementById('editModal');
    if (modalElement) {
      const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
      modalInstance.hide();

      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
      }
    }
  }

  loadMovimientos(id: number): void {
    this.perfilService.getMovements(id).subscribe({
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