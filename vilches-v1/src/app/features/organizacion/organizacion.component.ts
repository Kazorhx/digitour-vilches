import { Component, OnInit, AfterViewInit, ElementRef, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { OrganizacionService } from './organizacion.service';
import { BannerComponent } from './components/banner/banner';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { CartelVilchesService } from '../adminzone/services/cartel-vilches-service';
import { CartelVilchesModel, Presentation } from '../adminzone/models/cartel-vilches.model';
import { PublicBusinessProfile } from './models/organizacion.model';
import { TouristRankingModel, SearchTouristRankingModel } from './models/tourist-ranking.model';
import { Auth } from '../../core/services/auth';
import { inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

declare var bootstrap: any;

@Component({
  selector: 'app-organizacion',
  standalone: true,
  imports: [CommonModule, RouterLink, BannerComponent, Breadcrumbs, ReactiveFormsModule],
  templateUrl: './organizacion.component.html',
  styleUrls: ['./organizacion.component.css']
})
export class OrganizacionComponent implements OnInit, AfterViewInit {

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
  private elementRef = inject(ElementRef);
  
  tourist = this.authService.getTourist();
  user = this.authService.getUser();
  public user_auth = this.authService.getUserAuthSignal();

  constructor(private organizacionService: OrganizacionService) { }

  private Cartel_Vilches_Service = inject(CartelVilchesService);
  private http = inject(HttpClient);
  private Tourist_Ranking_Form_Builder = inject(FormBuilder);
  private dom_sanitizer = inject(DomSanitizer);

  public Is_Mobile = signal(window.innerWidth < 768);
  public cartel_vilches = signal<CartelVilchesModel | null>(null);
  public presentation_vilches = signal<Presentation | null>(null);
  public presentacion = signal<any>(null);
  public Public_Business_Profile = signal<PublicBusinessProfile[]>([]);
  public Tourist_Ranking = signal<TouristRankingModel[]>([]);
  public Tourist_Raking_Details = signal<SearchTouristRankingModel | null>(null);
  public Error_Message = signal<string>('');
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
  
  Form_Group_Tourist_Ranking!: FormGroup;
  message_expired: string = '';
  map_url!: SafeResourceUrl;

  @HostListener('window:resize')
  onResize(): void
  {
    this.Is_Mobile.set(window.innerWidth < 768);
  }

  ngOnInit(): void {
    this.cargarDatosAsincronos();
    this.loadCartelVilches();
    this.loadPresentacion();
    this.loadPresentacionVilches();
    this.cargarSocios();
    this.loadPublicBusinessProfile();
    this.loadTouristRankingPoints();

    this.message_expired = history.state.message;

    setTimeout(() => {
      this.message_expired = '';
    }, 3000);

    this.Form_Group_Tourist_Ranking = this.Tourist_Ranking_Form_Builder.group({
      tourist_nickname: ['', [Validators.required]]
    });
  }

  ngAfterViewInit(): void {
    const tooltipTriggerList = this.elementRef.nativeElement.querySelectorAll(
      '[data-bs-toggle="tooltip"]'
    );

    tooltipTriggerList.forEach((tooltipTriggerEl: HTMLElement) => {
      new bootstrap.Tooltip(tooltipTriggerEl);
    });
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
  
  loadPresentacionVilches(): void
  {
    this.Cartel_Vilches_Service.getPresentation().subscribe({
      next: (get_presentation) => {
        this.presentation_vilches.set(get_presentation.data);
        this.map_url = this.dom_sanitizer.bypassSecurityTrustResourceUrl(
          this.presentation_vilches()!.url_address
        );
        // console.log(this.presentation_vilches());
      },
      error: (error_get_presentation) => {
        console.log(error_get_presentation);
      },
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
        // console.log(this.Public_Business_Profile());
      },
      error: (error_get_public_business_profile) => { console.log(error_get_public_business_profile); },
    });
  }

  getDescriptionPreview(description: string | null | undefined): string
  {
    if (!description)
    {
      return 'Sin descripción';
    }

    const textContent = new DOMParser()
    .parseFromString(description, 'text/html')
    .body
    .textContent || '';

    if (textContent.length <= 95)
    {
      return description;
    }

    return textContent.substring(0, 95) + '...';
  }

  loadTouristRankingPoints(): void
  {
    this.organizacionService.getTouristRanking().subscribe({
      next: (get_tourist_ranking) => {
        this.Tourist_Ranking.set(get_tourist_ranking.data);
        // console.log(this.Tourist_Ranking());
      },
      error: (error_get_tourist_ranking) => {console.log(error_get_tourist_ranking);},
    });
  }

  hasTourists(rank: string): boolean {
    return this.Tourist_Ranking().some(
      ranking =>
        ranking.rank_label === rank &&
        ranking.tourists.length > 0
    );
  }

  loadTouristRankingPointsDetails(): void
  {
    this.organizacionService.getTouristRankingDetail(this.Form_Group_Tourist_Ranking.getRawValue()).subscribe({
      next: (get_tourist_ranking_details) => {
        this.Tourist_Raking_Details.set(get_tourist_ranking_details.data);
        console.log(this.Tourist_Raking_Details());
      },
      error: (error_get_tourist_ranking_details) => {
        this.Error_Message.set(error_get_tourist_ranking_details.error?.message);
        setTimeout(() => {
          this.Error_Message.set('');
        }, 3000);

        // console.log(error_get_tourist_ranking_details);
      },
    });
  }

  clearTouristRankingPointsDetails(): void
  {
    this.Tourist_Raking_Details.set(null);
    this.Form_Group_Tourist_Ranking.reset();
  }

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
