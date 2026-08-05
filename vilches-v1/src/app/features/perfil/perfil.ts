import { Component, OnInit, signal, inject, effect, AfterViewInit, computed } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PerfilService } from './services/perfil-services';
import { PerfilModel } from './models/perfil.model';
import { PerfilMovimientos } from './models/perfil-movimientos';
import { PerfilComunas } from './models/perfil-comunas';
import { PerfilUser } from './models/perfil.model';
import { CategoriasPerfil } from './models/perfil-categorias';
import { Auth } from '../../core/services/auth';
import { finalize } from 'rxjs';
import DataTable from 'datatables.net-bs5';
import { PerfilEventos } from './models/perfil-eventos';

declare var bootstrap: any;

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QRCodeComponent, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit, AfterViewInit {

  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);
  private perfilService = inject(PerfilService);
  private route = inject(ActivatedRoute);

  private dataTable: any;

  public perfilUsuario = signal<PerfilUser | null>(null);
  public movimientosTabla = signal<PerfilMovimientos | null>(null);
  public comunas = signal<PerfilComunas[] | null>(null);
  public eventos = signal<PerfilEventos[]>([]);
  public perfilModel = signal<PerfilModel | null>(null);
  public categorias = signal<CategoriasPerfil | null>(null);

  public isLoading = signal<boolean>(true);

  alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);

  showAlert(text: string, type: 'success' | 'danger' | 'warning' | 'info', duration: number = 3000) {
    const iconMap = {
      success: 'ri-checkbox-circle-fill',
      danger: 'ri-error-warning-fill',
      warning: 'ri-alert-fill',
      info: 'ri-information-fill'
    };

    this.alertMessage.set({
      text,
      type,
      icon: iconMap[type] || 'ri-information-fill'
    });

    if (duration > 0) {
      setTimeout(() => {
        if (this.alertMessage()?.text === text) {
          this.alertMessage.set(null);
        }
      }, duration);
    }
  }

  public qrData = computed(() => {
    const codigoTurista = this.perfilModel()?.user?.code;
    return codigoTurista ? `https://digitour.cl/vilches/qr-turista/${codigoTurista}` : '';
  });

  public formPerfil!: FormGroup;
  eventoIdSeleccionado: number | null = null;

  constructor() {

    this.formPerfil = this.fb.group({
      nickname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [
        Validators.pattern('^[0-9]*$'),
        Validators.minLength(8),
        Validators.maxLength(8)
      ]],
      birth_year: ['', [
        Validators.pattern('^[0-9]*$'),
        Validators.minLength(4),
        Validators.maxLength(4),
        Validators.min(1900),
        Validators.max(new Date().getFullYear())
      ]],
      commune_id: [''],
      gender: ['']
    });

    // EFECTO: Cuando existan movimientos, inicializar DataTables
    effect(() => {
      const movimientos = this.movimientosTabla();
      if (movimientos && movimientos.rows.length > 0) {
        setTimeout(() => {
          this.initTable();
        }, 50);
      }
    });

    // EFECTO: Rellenar formulario cuando se cargue el usuario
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
      this.loadCategorias(id);
    } else {
      this.showAlert('Sesión no válida.', 'danger', 0);
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
      [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));
    }, 500);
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
          console.error("Error al cargar perfil:", err);
          this.showAlert('Error al cargar la información del perfil.', 'danger', 0);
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

  loadCategorias(id: number): void {
    this.isLoading.set(true);
    this.perfilService.getCategoriasPerfil(id)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.categorias.set(response.data);
          }
        },
        error: (err) => {
          console.error("Error al cargar las categorías del perfil:", err);
          this.showAlert('Error al cargar datos de ranking.', 'danger');
        }
      });
  }

  loadEventos(id: number): void {
    this.isLoading.set(true);
    this.perfilService.getEventosPerfil(id)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            // Transformamos cada evento para corregir el formato de la fecha
            const eventosMapeados = response.data.map((evento: any) => {
              if (evento.event_datetime && typeof evento.event_datetime === 'string') {
                const [datePart, timePart] = evento.event_datetime.split(' ');
                const [day, month, year] = datePart.split('/');
                
                // Convertimos a formato ISO estándar YYYY-MM-DDTHH:mm:ss
                evento.event_datetime = new Date(`${year}-${month}-${day}T${timePart}`);
              }
              return evento;
            });

            this.eventos.set(eventosMapeados);
          } else {
            this.eventos.set([]);
          }
        },
        error: () => this.showAlert('Error al cargar eventos inscritos.', 'danger')
      });
  }

  copiarCodigo(): void {
    const code = this.perfilModel()?.user?.code;
    if (code) {
      navigator.clipboard.writeText(code).then(() => {
        this.showAlert('¡Código copiado al portapapeles!', 'success');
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
    this.alertMessage.set(null);

    const formValues = this.formPerfil.value;
    const perfilActual = this.perfilModel()!;
    const idComunaSelected = formValues.commune_id;
    
    let comunaObj: PerfilComunas = { id: null, name: null };

    if (
      idComunaSelected !== null && 
      idComunaSelected !== 'null' && 
      idComunaSelected !== '' && 
      Number(idComunaSelected) > 0
    ) {
      const comunaEncontrada = this.comunas()?.find(c => Number(c.id) === Number(idComunaSelected));
      comunaObj = {
        id: Number(idComunaSelected),
        name: comunaEncontrada ? comunaEncontrada.name : null
      };
    }

    const modeloActualizado: PerfilModel = {
      ...perfilActual,
      user: {
        ...perfilActual.user,
        nickname: formValues.nickname,
        email: formValues.email,
        phone: formValues.phone ? String(formValues.phone).trim() : null,
        birth_year: formValues.birth_year ? String(formValues.birth_year).trim() : null,
        gender: formValues.gender ? String(formValues.gender).trim() : null,
        commune: comunaObj
      }
    };

    this.perfilService.updatePerfil(modeloActualizado).subscribe({
      next: (res) => {
        if (res && res.success && res.data) {
          this.perfilModel.set(res.data);
          this.perfilUsuario.set(res.data.user);
        } else {
          this.perfilModel.set(modeloActualizado);
          this.perfilUsuario.set(modeloActualizado.user);
        }
        
        this.cerrarModal();
        this.isLoading.set(false);
        this.showAlert('¡Perfil actualizado con éxito!', 'success');
      },
      error: (err) => {
        console.error("Detalle del error al guardar perfil:", err);
        this.isLoading.set(false);
        this.showAlert('No se pudieron guardar los cambios. Verifique los datos.', 'danger', 0);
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
    
    if (!email) {
      this.showAlert('No se encontró un correo electrónico válido.', 'danger');
      return;
    }

    this.isLoading.set(true);
    this.alertMessage.set(null);

    this.perfilService.CambioContrasena(email)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.showAlert(`¡Correo de cambio de contraseña enviado exitosamente a ${email}!`, 'success', 5000);
          } else {
            this.showAlert('Hubo un problema al procesar la solicitud.', 'danger');
          }
        },
        error: (err) => {
          console.error("Error al cambiar contraseña:", err);
          this.showAlert('No se pudo enviar el correo. Inténtelo más tarde.', 'danger');
        }
      });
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

  prepararCancelacion(eventId: number): void {
    this.eventoIdSeleccionado = eventId;
  }

  confirmarDesinscripcion(): void {
    const eventId = this.eventoIdSeleccionado;
    const touristId = this.perfilModel()?.user?.id;

    if (!eventId) return;

    if (!touristId) {
      this.showAlert('No se pudo identificar la sesión del usuario.', 'danger');
      return;
    }

    this.isLoading.set(true);
    this.alertMessage.set(null);

    const requestData = { eventId, touristId };

    this.perfilService.cancelarInscripcion(requestData)
      .pipe(finalize(() => {
        this.isLoading.set(false);
        this.eventoIdSeleccionado = null;
      }))
      .subscribe({
        next: (response) => {
          if (response.success || response.code === 404) {
            this.eventos.update(eventosActuales => 
              eventosActuales.filter(ev => ev.id !== eventId)
            );
            this.showAlert('Inscripción cancelada con éxito.', 'success');
          } else {
            this.showAlert(response.message || 'No se pudo procesar la cancelación.', 'danger');
          }
        },
        error: (err) => {
          if (err.status === 404 && err.error?.message?.includes('no está inscrito')) {
            this.eventos.update(eventosActuales => 
              eventosActuales.filter(ev => ev.id !== eventId)
            );
            this.showAlert('El evento ya había sido cancelado.', 'warning');
          } else {
            console.error("Error al desinscribir:", err);
            this.showAlert('Ocurrió un problema al procesar la cancelación.', 'danger');
          }
        }
      });
  }
}