import { Component, OnInit, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { OrganizacionService } from './organizacion.service';
import { BannerComponent } from './components/banner/banner';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { CartelVilchesService } from '../adminzone/services/cartel-vilches-service';
import { CartelVilchesModel } from '../adminzone/models/cartel-vilches.model';
import { PublicBusinessProfile } from './models/organizacion.model';
import { Auth } from '../../core/services/auth';
import { inject } from '@angular/core';

@Component({
  selector: 'app-organizacion',
  standalone: true,
  imports: [CommonModule, RouterLink, BannerComponent, Breadcrumbs],
  templateUrl: './organizacion.component.html',
  styleUrls: ['./organizacion.component.css']
})
export class OrganizacionComponent implements OnInit {

  listaPromociones: any[] = [];
  listaPanoramasCarrusel: any[] = [];
  
  listaPanoramas: any[] = [];
  categorias: string[] = ['Todos', 'Alojamiento', 'Gastronomía', 'Actividades'];
  categoriaSeleccionada: string = 'Todos';

  // ── Socios / Negocios locales ──
  listaSocios: any[] = [];
  categoriasSocios: string[] = [
    'Todos',
    'Hostales',
    'Refugios',
    'Cabañas',
    'Centros de turismo',
    'Operadores turísticos',
    'Guías',
    'Servicios de alimentación',
    'Viñedos'
  ];
  public categoriaSocioSeleccionada = signal('Todos');

  private authService = inject(Auth);
  
  tourist = this.authService.getTourist();
  user = this.authService.getUser();

  constructor(private organizacionService: OrganizacionService) { }

  private Cartel_Vilches_Service = inject(CartelVilchesService);
  private http = inject(HttpClient);

  public Is_Mobile = signal(window.innerWidth < 768);
  public cartel_vilches = signal<CartelVilchesModel|null>(null);
  public presentacion = signal<any>(null);
  public Public_Business_Profile = signal<PublicBusinessProfile[]>([]);
  public Show_View_More_Button = computed(() => {

    const limit = this.Is_Mobile() ? 6 : 8;

    return this.Filtered_Business_Profile().length > limit;

  });

  public Visible_Business_Profile = computed(() => {

    const limit = this.Is_Mobile() ? 6 : 8;

    return this.Filtered_Business_Profile().slice(0, limit);

  });

  public Filtered_Business_Profile = computed(() => {

    // console.log('Categoría:', this.categoriaSocioSeleccionada());

    if (this.categoriaSocioSeleccionada() === 'Todos')
    {
      return this.Public_Business_Profile();
    }

    return this.Public_Business_Profile().filter(
      business => business.category_name === this.categoriaSocioSeleccionada()
    );

  });
  
  message_expired: string = '';

  @HostListener('window:resize')
  onResize(): void
  {
    this.Is_Mobile.set(window.innerWidth < 768);
  }

  ngOnInit(): void {
    this.cargarDatosAsincronos();
    this.loadCartelVilches();
    this.loadPresentacion();
    this.cargarSocios();
    this.loadPublicBusinessProfile();

    this.message_expired = history.state.message;

    setTimeout(() => {
      this.message_expired = '';
    }, 3000);
  }

  loadPresentacion(): void {
    this.organizacionService.getPresentation(1).subscribe({
      next: (res) => {
        // La API de OBI a veces devuelve en res.data, y a veces directo
        const payload = res.data ? res.data : res;
        this.presentacion.set(payload);
        // console.log('✅ Presentación de la Organización cargada:', payload);
      },
      error: (err) => {
        console.error('❌ Error al cargar presentación de la Organización:', err);
      }
    });
  }

  loadCartelVilches(): void
  {
    this.Cartel_Vilches_Service.getCartelVilches().subscribe({
      next: (get_cartel_vilches) => {
        this.cartel_vilches.set(get_cartel_vilches.data);
        // console.log(get_cartel_vilches);
      },
      error: (error_get_cartel_vilches) => {
        console.log(error_get_cartel_vilches);
      }
    });
  }

  loadPublicBusinessProfile(): void
  {
    this.organizacionService.getPublicBusinessProfile().subscribe({
      next: (get_public_business_profile) => {
        this.Public_Business_Profile.set(get_public_business_profile.data);
        console.log(this.Public_Business_Profile());
      },
      error: (error_get_public_business_profile) => { console.log(error_get_public_business_profile); },
    });
  }

  loadTouristRankingPoints(): void
  {}

  cargarDatosAsincronos() {
    this.organizacionService.getPromociones().subscribe(data => {
      this.listaPromociones = data;
    });

    this.organizacionService.getPanoramasCarrusel().subscribe(data => {
      this.listaPanoramasCarrusel = data;
    });

    this.organizacionService.getPanoramas().subscribe(data => {
      this.listaPanoramas = data;
    });
  }

  cargarSocios(): void {
    this.http.get<any[]>('assets/data/socios3.json').subscribe(res => {
      this.listaSocios = res || [];
    });
  }

  seleccionarCategoria(cat: string) {
    this.categoriaSeleccionada = cat;
  }

  seleccionarCategoriaSocio(cat: string) {
    this.categoriaSocioSeleccionada.set(cat);
  }

  sociosPorCategoria(): any[] {
    if (this.categoriaSocioSeleccionada() === 'Todos') {
      return this.listaSocios;
    }
    return this.listaSocios.filter(s => s.categoria === this.categoriaSocioSeleccionada);
  }

  get panoramasFiltrados() {
    if (this.categoriaSeleccionada === 'Todos') {
      return this.listaPanoramas;
    }
    return this.listaPanoramas.filter(p => p.categoria === this.categoriaSeleccionada);
  }

  abrirRegistro() {
    console.log("Activando modal de registro para Turista...");
  }

}
