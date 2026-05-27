import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Evento } from '../../core/models/evento.model';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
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

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
    private authService: Auth,
  ) {}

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
        console.error('Error fetching business for detail view:', err);
      }
    });

    this.service.getEvento(Number(id), this.businessId).subscribe({
      next: (data) => {
        this.evento = data;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
  }

  get cupoOcupado(): number {
    if (!this.evento) return 0;
    return this.evento.cupo_total - this.evento.cupo_disponible;
  }

  get porcentajeCupo(): number {
    if (!this.evento || this.evento.cupo_total === 0) return 0;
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

  enviarInscripcion(): void {
    // Aquí iría la lógica del backend para guardar al usuario en el evento
    this.inscripcionEnviada = true;
  }

  resetInscripcion(): void {
    this.inscripcionEnviada = false;
    this.inscripcionError = false;
  }
}
