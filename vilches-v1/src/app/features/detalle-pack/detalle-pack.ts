import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Pack } from '../../core/models/pack.model';
import { DetallePacksModel, DetallePacksOrganizersModel } from './models/detalle-pack.model';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
import { DetallePackService } from './services/detalle-pack-service';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-detalle-pack',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, Breadcrumbs],
  templateUrl: './detalle-pack.html',
  styleUrls: ['./detalle-pack.css'],
})
export class DetallePackComponent implements OnInit {

  pack: Pack | null = null;
  cargando = true;
  tabActiva: 'descripcion' | 'incluye' | 'organizador' = 'descripcion';
  businessId: number = 1;
  negocioData = signal<any>(null);

  volverUrl: string = '/vilches/organizacion';

  // Formulario de solicitud
  form = { nombre: '', email: '', telefono: '', fecha: '', personas: 1 };
  solicitudEnviada = false;
  solicitudError = false;

  get isLoggedIn(): boolean {
    return !!this.authService.getTourist()();
  }

  private detalle_pack_service = inject(DetallePackService);

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
    private authService: Auth,
  ) {}

  public detalle_packs_model = signal<DetallePacksModel | null>(null);
  public detalle_packs_organizers_model = signal<DetallePacksOrganizersModel[]>([]);

  ngOnInit(): void {
    if (history.state && history.state.source === 'negocio') {
      const bId = history.state.businessId;
      this.volverUrl = bId ? `/vilches/negocio/${bId}` : '/vilches/organizacion';
    }

    const id = this.route.snapshot.paramMap.get('id');
    this.businessId = history.state?.businessId ? Number(history.state.businessId) : 1;
    
    // Fetch business details
    this.service.getBusiness(this.businessId).subscribe({
      next: (biz) => {
        this.negocioData.set(biz);
      },
      error: (err) => {
        console.error('Error fetching business for pack detail view:', err);
      }
    });

    this.service.getPack(Number(id), this.businessId).subscribe({
      next: (data) => {
        console.log('📦 [DetallePackComponent] Datos del pack recibidos en el componente:', data);
        this.pack = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('❌ [DetallePackComponent] Error recibido en el componente:', err);
        this.cargando = false;
      },
    });

    const id_business = Number(this.route.snapshot.paramMap.get('id1'));
    const id_pack = Number(this.route.snapshot.paramMap.get('id'));
    
    this.DetailsPacks(id_business, id_pack);
  }
  
  DetailsPacks(id_business: number, id_pack: number)
  {
    this.detalle_pack_service.getPacksDetails(id_business, id_pack).subscribe({
      next: (get_event_detail) => {
        this.detalle_packs_model.set(get_event_detail.data);
        this.detalle_packs_organizers_model.set(get_event_detail.data.organizers);
        console.log(this.detalle_packs_model());
        console.log(this.detalle_packs_organizers_model());
        this.cargando = false;
      },
      error: (error_get_event_detail) => { console.log(error_get_event_detail); },
    });
  }

  get whatsappLinkReserva(): string | null {
    if (!this.pack?.organizador?.whatsapp) return null;
    
    const baseWa = this.pack.organizador.whatsapp.trim();
    const mensaje = `Hola, estoy interesado en el pack "${this.pack.nombre}". ¿Podrían brindarme más información para solicitarlo?`;
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    const conector = baseWa.includes('?') ? '&' : '?';
    return `${baseWa}${conector}text=${mensajeCodificado}`;
  }

  get precioFormateado(): string {
    if (!this.pack) return '';
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(this.pack.precio);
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

  enviarSolicitud(): void {
    // Aquí iría la lógica del backend para guardar al usuario actual en la reserva del pack
    this.solicitudEnviada = true;
  }

  resetSolicitud(): void {
    this.solicitudEnviada = false;
    this.solicitudError = false;
  }
}
