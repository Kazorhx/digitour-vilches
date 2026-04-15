import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Pack } from '../../core/models/pack.model';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';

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

  volverUrl: string = '/organizacion';

  // Formulario de solicitud
  form = { nombre: '', email: '', telefono: '', fecha: '', personas: 1 };
  solicitudEnviada = false;
  solicitudError = false;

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
    this.service.getPack(Number(id)).subscribe({
      next: (data) => {
        this.pack = data;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      },
    });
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
    if (!this.form.nombre.trim() || !this.form.telefono.trim()) {
      this.solicitudError = true;
      return;
    }
    this.solicitudError = false;
    this.solicitudEnviada = true;
    this.form = { nombre: '', email: '', telefono: '', fecha: '', personas: 1 };
    // TODO (backend): this.service.solicitarPack(packId, this.form).subscribe(...)
  }

  resetSolicitud(): void {
    this.solicitudEnviada = false;
    this.solicitudError = false;
  }
}
