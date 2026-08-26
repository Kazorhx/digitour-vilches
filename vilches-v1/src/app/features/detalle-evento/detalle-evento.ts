import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Evento } from '../../core/models/evento.model';
import { DetalleEventoModel, DetalleEventoOrganizersModel, InscripcionesEventosTuristaModel } from './models/detalle_evento.model';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
import { DetalleEventoService } from './services/detalle-evento-service';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-detalle-evento',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Breadcrumbs],
  templateUrl: './detalle-evento.html',
  styleUrls: ['./detalle-evento.css'],
})
export class DetalleEventoComponent implements OnInit {

  evento: Evento | null = null;
  cargando = true;
  tabActiva: 'descripcion' | 'incluye' | 'organizador' = 'descripcion';
  businessId: number = 1;
  negocioData = signal<any>(null);

  volverUrl: string = '/vilches/organizacion';

  // Formulario de inscripción
  form = { nombre: '', telefono: '', codigo: '' };
  inscripcionEnviada = false;
  inscripcionError = false;

  get isLoggedIn(): boolean {
    return !!this.authService.getTourist()();
  }
  private detalle_evento_service = inject(DetalleEventoService);

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
  ) {}
  private authService = inject(Auth);
  
  public detalle_evento = signal<DetalleEventoModel | null>(null);
  public organizers_evento = signal<DetalleEventoOrganizersModel[]>([]);
  public signal_id_business = signal<number>(0);
  public signal_id_event = signal<number>(0);

  public Success_Message = signal<string>('');
  public Error_Message = signal<string>('');
  public capacity_event = signal<number | null>(null);

  public Inscripcion_Eventos_Turista = signal<InscripcionesEventosTuristaModel[]>([]);
  public turistas_inscritos = computed(() =>
    this.Inscripcion_Eventos_Turista().some(evento => evento.id === this.signal_id_event()
    )
  );

  public tourist = this.authService.getTourist();

  ngOnInit(): void {
    if (history.state && history.state.source === 'negocio') {
      const bId = history.state.businessId;
      this.volverUrl = bId ? `/vilches/negocio/${bId}` : '/vilches/organizacion';
    }

    // console.log(this.tourist()?.id || null);
    
    const id = this.route.snapshot.paramMap.get('id');
    this.businessId = history.state?.businessId ? Number(history.state.businessId) : 1;
    
    // Fetch business details
    this.service.getBusiness(this.businessId).subscribe({
      next: (biz) => {
        this.negocioData.set(biz);
      },
      error: (err) => {
        console.error('Error fetching business for detail view:', err);
      }
    });
    
    if (this.tourist())
    {
      this.getInscripcionEventosTurista(this.tourist()?.id);
      // console.log(this.tourist()?.id);
    }
    

    const id_business = Number(this.route.snapshot.paramMap.get('id1'));
    const id_event = Number(this.route.snapshot.paramMap.get('id'));

    this.signal_id_business.set(id_business);
    this.signal_id_event.set(id_event);
    
    this.DetailsEvent(id_business, id_event);

    // this.service.getEvento(Number(id), this.businessId).subscribe({
    //   next: (data) => {
    //     this.evento = data;
    //     this.cargando = false;
    //   },
    //   error: () => {
    //     this.cargando = false;
    //   },
    // });
  }

  DetailsEvent(id_business: number, id_event: number)
  {
    this.detalle_evento_service.getEventDetails(id_business, id_event).subscribe({
      next: (get_event_detail) => {
        this.detalle_evento.set(get_event_detail.data);
        this.organizers_evento.set(get_event_detail.data.organizers);
        this.capacity_event.set(get_event_detail.data.capacity);
        // console.log(this.detalle_evento());
        // console.log(this.organizers_evento());
        this.cargando = false;
      },
      error: (error_get_event_detail) => { console.log(error_get_event_detail); },
    });
  }

  get cupoOcupado(): number {
    if (!this.evento || this.evento.cupo_total === null || this.evento.cupo_disponible === null) return 0;
    return this.evento.cupo_total - this.evento.cupo_disponible;
  }

  get porcentajeCupo(): number {
    if (!this.evento || this.evento.cupo_total === null || this.evento.cupo_total === 0) return 0;
    return Math.round((this.cupoOcupado / this.evento.cupo_total) * 100);
  }

  seleccionarTab(tab: 'descripcion' | 'incluye' | 'organizador'): void {
    this.tabActiva = tab;
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement;
    if (fallback) fallback.style.display = 'flex';
  }

  enviarInscripcion(id_business: number, id_event: number, id_tourist: number): void {
    // Aquí iría la lógica del backend para guardar al usuario en el evento
    // this.inscripcionEnviada = true;
    this.detalle_evento_service.createInscripcionEvento(null, id_business, id_event, id_tourist).subscribe({
      next: (post_inscripcion) => {
        // console.log(post_inscripcion);
        this.Success_Message.set(post_inscripcion.message);

        setTimeout(() => {
          this.Success_Message.set('');
        }, 3000);
        
        this.getInscripcionEventosTurista(this.tourist()?.id);
      },
      error: (error_post_inscripcion) => {
        this.Error_Message.set(error_post_inscripcion.error?.message);
        setTimeout(() => {
          this.Error_Message.set('');
        }, 3000);

        // console.log(error_post_inscripcion);
      },
    });
  }
  
  getInscripcionEventosTurista(id_tourist: number): void
  {
    this.detalle_evento_service.getInscripcionEventsTourist(id_tourist).subscribe({
      next: (get_inscripcion_eventos_turista) => {
        this.Inscripcion_Eventos_Turista.set(get_inscripcion_eventos_turista.data);
        // console.log(this.Inscripcion_Eventos_Turista());
      },
      error: (error_get_inscripcion_eventos_turista) => {console.log(error_get_inscripcion_eventos_turista);},
    });
  }

  resetInscripcion(): void {
    this.inscripcionEnviada = false;
    this.inscripcionError = false;
  }
}
