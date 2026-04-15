import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Evento } from '../../core/models/evento.model';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';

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

  volverUrl: string = '/organizacion';

  // Formulario de inscripción
  form = { nombre: '', telefono: '', codigo: '' };
  inscripcionEnviada = false;
  inscripcionError = false;

  // TODO (auth): Reemplazar por this.authService.isLoggedIn()
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
  ) {}

  ngOnInit(): void {
    if (history.state && history.state.source === 'negocio') {
      this.volverUrl = '/negocio';
    }
    
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getEvento(Number(id)).subscribe({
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
    if (!this.form.nombre.trim() || !this.form.telefono.trim()) {
      this.inscripcionError = true;
      return;
    }
    this.inscripcionError = false;
    this.inscripcionEnviada = true;
    this.form = { nombre: '', telefono: '', codigo: '' };
    // TODO (backend): this.service.inscribirse(eventoId, this.form).subscribe(...)
  }

  resetInscripcion(): void {
    this.inscripcionEnviada = false;
    this.inscripcionError = false;
  }
}
