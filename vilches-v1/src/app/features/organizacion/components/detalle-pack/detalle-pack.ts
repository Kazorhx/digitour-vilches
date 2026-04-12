import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Pack } from '../../../../core/models/pack.model';
import { DetalleTuristaService } from '../../detalle-turista.service';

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

  // TODO (auth): Reemplazar por this.authService.isLoggedIn()
  // cuando el servicio de autenticación esté disponible.
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private service: DetalleTuristaService,
  ) {}

  ngOnInit(): void {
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
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(this.pack.precio);
  }
}
