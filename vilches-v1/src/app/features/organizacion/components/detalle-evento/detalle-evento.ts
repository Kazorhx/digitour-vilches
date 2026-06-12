import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Evento } from '../../../../core/models/evento.model';
import { DetalleTuristaService } from '../../detalle-turista.service';
import { Auth } from '../../../../core/services/auth';

@Component({
  selector: 'app-detalle-evento',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-evento.html',
  styleUrls: ['./detalle-evento.css'],
})
export class DetalleEventoComponent implements OnInit {

  evento: Evento | null = null;
  cargando = true;
  tabActiva: 'descripcion' | 'organizador' = 'descripcion';
  businessId: number = 1;
  negocioData = signal<any>(null);

  get isLoggedIn(): boolean {
    return !!this.authService.getTourist()();
  }

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
    private authService: Auth,
  ) {}

  ngOnInit(): void {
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
    if (!this.evento || this.evento.cupo_total === null || this.evento.cupo_disponible === null) return 0;
    return this.evento.cupo_total - this.evento.cupo_disponible;
  }

  get porcentajeCupo(): number {
    if (!this.evento || this.evento.cupo_total === null || this.evento.cupo_total === 0) return 0;
    return Math.round((this.cupoOcupado / this.evento.cupo_total) * 100);
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const fallback = img.nextElementSibling as HTMLElement;
    if (fallback) fallback.style.display = 'flex';
  }

  seleccionarTab(tab: 'descripcion' | 'organizador'): void {
    this.tabActiva = tab;
  }
}
