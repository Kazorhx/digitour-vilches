import { Component, OnInit, signal, inject, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PerfilService } from './services/perfil-services';
import { PerfilModel } from './models/perfil.model';
import { PerfilMovimientos } from './models/perfil-movimientos';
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
  public movimientosTabla = signal<PerfilMovimientos | null>(null);
  public eventos = signal<any[]>([]);
  public perfilModel = signal<PerfilModel | null>(null);

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);
  public successMessage = signal<string | null>(null);


  public qrImagenUrl = 'assets/images/qr-default.png';
  public formPerfil!: FormGroup;
  public comunasDisponibles = ['Arica', 'Camarones', 'Putre', 'General Lagos', 'Iquique', 'Alto Hospicio', 'Pozo Almonte', 'Camiña', 'Colchane', 'Huara', 'Pica', 'Antofagasta', 'Mejillones', 'Sierra Gorda', 'Taltal', 'Calama', 'Ollagüe', 'San Pedro de Atacama', 'Tocopilla', 'María Elena', 'Copiapó', 'Caldera', 'Tierra Amarilla', 'Vallenar', 'Alto del Carmen', 'Freirina', 'Huasco', 'Chañaral', 'Diego de Almagro', 'La Serena', 'Coquimbo', 'Andacollo', 'La Higuera', 'Paiguano', 'Vicuña', 'Illapel', 'Canela', 'Los Vilos', 'Salamanca', 'Ovalle', 'Combarbalá', 'Monte Patria', 'Punitaqui', 'Río Hurtado', 'Valparaíso', 'Casablanca', 'Concón', 'Juan Fernández', 'Puchuncaví', 'Quintero', 'Viña del Mar', 'Isla de Pascua', 'Los Andes', 'Calle Larga', 'Rinconada', 'San Esteban', 'La Ligua', 'Cabildo', 'Papudo', 'Petorca', 'Zapallar', 'Quillota', 'Calera', 'Hijuelas', 'La Cruz', 'Nogales', 'San Antonio', 'Algarrobo', 'Cartagena', 'El Quisco', 'El Tabo', 'Santo Domingo', 'San Felipe', 'Catemu', 'Llaillay', 'Panquehue', 'Putaendo', 'Santa María', 'Quilpué', 'Limache', 'Olmué', 'Villa Alemana', 'Santiago', 'Cerrillos', 'Cerro Navia', 'Conchalí', 'El Bosque', 'Estación Central', 'Huechuraba', 'Independencia', 'La Cisterna', 'La Florida', 'La Granja', 'La Pintana', 'La Reina', 'Las Condes', 'Lo Barnechea', 'Lo Espejo', 'Lo Prado', 'Macul', 'Maipú', 'Ñuñoa', 'Pedro Aguirre Cerda', 'Peñalolén', 'Providencia', 'Pudahuel', 'Quilicura', 'Quinta Normal', 'Recoleta', 'Renca', 'San Joaquín', 'San Miguel', 'San Ramón', 'Vitacura', 'Puente Alto', 'Pirque', 'San José de Maipo', 'Colina', 'Lampa', 'Tiltil', 'San Bernardo', 'Buin', 'Calera de Tango', 'Paine', 'Melipilla', 'Alhué', 'Curacaví', 'María Pinto', 'San Pedro', 'Talagante', 'El Monte', 'Isla de Maipo', 'Padre Hurtado', 'Peñaflor', 'Rancagua', 'Codegua', 'Coinco', 'Coltauco', 'Doñihue', 'Graneros', 'Las Cabras', 'Machalí', 'Malloa', 'Mostazal', 'Olivar', 'Peumo', 'Pichidegua', 'Quinta de Tilcoco', 'Rengo', 'Requínoa', 'San Vicente', 'Pichilemu', 'La Estrella', 'Litueche', 'Marchihue', 'Navidad', 'Paredones', 'San Fernando', 'Chépica', 'Chimbarongo', 'Lolol', 'Nancagua', 'Palmilla', 'Peralillo', 'Placilla', 'Pumanque', 'Santa Cruz', 'Talca', 'Constitución', 'Curepto', 'Empedrado', 'Maule', 'Pelarco', 'Pencahue', 'Río Claro', 'San Clemente', 'San Rafael', 'Cauquenes', 'Chanco', 'Pelluhue', 'Curicó', 'Hualañé', 'Licantén', 'Molina', 'Rauco', 'Romeral', 'Sagrada Familia', 'Teno', 'Vichuquén', 'Linares', 'Colbún', 'Longaví', 'Parral', 'Retiro', 'San Javier', 'Villa Alegre', 'Yerbas Buenas', 'Chillán', 'Bulnes', 'Chillán Viejo', 'El Carmen', 'Pemuco', 'Pinto', 'Quillón', 'San Ignacio', 'Yungay', 'Quirihue', 'Cobquecura', 'Coelemu', 'Ninhue', 'Portezuelo', 'Ránquil', 'Treguaco', 'San Carlos', 'Coihueco', 'Ñiquén', 'San Fabián', 'San Nicolás', 'Concepción', 'Coronel', 'Chiguayante', 'Florida', 'Hualpén', 'Lota', 'Penco', 'San Pedro de la Paz', 'Santa Juana', 'Talcahuano', 'Tomé', 'Hualqui', 'Lebu', 'Arauco', 'Cañete', 'Contulmo', 'Curanilahue', 'Los Álamos', 'Tirúa', 'Los Ángeles', 'Antuco', 'Cabrero', 'Laja', 'Mulchén', 'Nacimiento', 'Negrete', 'Quilaco', 'Quilleco', 'San Rosendo', 'Santa Bárbara', 'Tucapel', 'Yumbel', 'Alto Biobío', 'Temuco', 'Carahue', 'Cunco', 'Curarrehue', 'Freire', 'Galvarino', 'Gorbea', 'Lautaro', 'Loncoche', 'Melipeuco', 'Nueva Imperial', 'Padre Las Casas', 'Perquenco', 'Pitrufquén', 'Pucón', 'Saavedra', 'Teodoro Schmidt', 'Toltén', 'Vilcún', 'Villarrica', 'Cholchol', 'Angol', 'Collipulli', 'Curacautín', 'Ercilla', 'Lonquimay', 'Los Sauces', 'Lumaco', 'Purén', 'Renaico', 'Traiguén', 'Victoria', 'Valdivia', 'Corral', 'Lanco', 'Los Lagos', 'Máfil', 'Mariquina', 'Paillaco', 'Panguipulli', 'La Unión', 'Futrono', 'Lago Ranco', 'Río Bueno', 'Puerto Montt', 'Calbuco', 'Cochamó', 'Fresia', 'Frutillar', 'Los Muermos', 'Llanquihue', 'Maullín', 'Puerto Varas', 'Castro', 'Ancud', 'Chonchi', 'Curaco de Vélez', 'Dalcahue', 'Puqueldón', 'Queilén', 'Quellón', 'Quemchi', 'Quinchao', 'Osorno', 'Puerto Octay', 'Purranque', 'Puyehue', 'Río Negro', 'San Juan de la Costa', 'San Pablo', 'Chaitén', 'Futaleufú', 'Hualaihué', 'Palena', 'Coyhaique', 'Lago Verde', 'Aysén', 'Cisnes', 'Guaitecas', 'Cochrane', 'O\'Higgins', 'Tortel', 'Chile Chico', 'Río Ibáñez', 'Punta Arenas', 'Laguna Blanca', 'Río Verde', 'San Gregorio', 'Cabo de Hornos', 'Antártica', 'Porvenir', 'Primavera', 'Timaukel', 'Natales', 'Torres del Paine'];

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
      const data = this.perfilModel()?.user;
      if (data) {
        this.formPerfil.patchValue({
          nickname: data.nickname,
          email: data.email,
          phone: data.phone,
          birth_year: data.birth_year,
          commune: data.commune,
          gender: data.gender
        }, { emitEvent: false });
      }
    });

    effect(() => {
      const movimientos = this.movimientosTabla();
      if (movimientos && movimientos.rows.length > 0) {
        setTimeout(() => {
          this.initTable();
        }, 50);
      }
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
    this.loadMovimientos();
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

  guardarCambios() {
    if (this.formPerfil.invalid || !this.perfilModel()) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const modeloActualizado: PerfilModel = {
      ...this.perfilModel()!,
      user: {
        ...this.perfilModel()!.user,
        ...this.formPerfil.value
      }
    };

    this.perfilService.updatePerfil(modeloActualizado)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (update_perfil) => {
          if (update_perfil.success) {
            this.perfilModel.set(update_perfil.data);

            this.successMessage.set('¡Información actualizada con éxito!');
            setTimeout(() => { window.location.reload(); }, 0)
          }
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
          this.errorMessage.set('No se pudo guardar la información. Intente nuevamente.');
        }
      });
  }

  loadMovimientos(): void {
    this.perfilService.getMovements().subscribe({
      next: (get_movimientos) => {
        if (get_movimientos.success) {
          this.movimientosTabla.set(get_movimientos.data);
        }
      },
      error: (err) => {
        console.error('Error cargando movimientos:', err);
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