import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Pack } from '../../../../core/models/pack.model';
import { DetalleTuristaService } from '../../detalle-turista.service';
import { Auth } from '../../../../core/services/auth';

@Component({
  selector: 'app-detalle-pack',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-pack.html',
  styleUrls: ['./detalle-pack.css'],
})
export class DetallePackComponent implements OnInit {

  pack: Pack | null = null;
  cargando = true;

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
    const businessId = history.state?.businessId ? Number(history.state.businessId) : 1;
    this.service.getPack(Number(id), businessId).subscribe({
      next: (data) => {
        console.log('📦 [DetallePackComponent - Org Copy] Datos del pack recibidos en el componente:', data);
        this.pack = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('❌ [DetallePackComponent - Org Copy] Error recibido en el componente:', err);
        this.cargando = false;
      },
    });
  }

  get precioFormateado(): string {
    if (!this.pack) return '';
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(this.pack.precio);
  }
}
