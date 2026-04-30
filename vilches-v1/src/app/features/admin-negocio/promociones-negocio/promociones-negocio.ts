import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PromocionesService } from './services/promociones.service';
import { PromocionModel } from './models/promociones.model';

@Component({
  selector: 'app-promociones-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promociones-negocio.html',
  styleUrl: './promociones-negocio.css'
})
export class PromocionesNegocioComponent implements OnInit {

  private promocionesService = inject(PromocionesService);
  public listaPromociones = signal<PromocionModel[]>([]);
  private idNegocio: number = 1; // ID de ejemplo, debe ser reemplazado por la lógica de sesión real

  ngOnInit(): void {
    this.cargarPromociones();
  }

  cargarPromociones(): void {
    this.promocionesService.getPromociones(this.idNegocio).subscribe({
      next: (response: any) => {
        this.listaPromociones.set(response.data);
        console.log('Promociones cargadas:', response.data);
      },
      error: (err: any) => {
        console.error('Error al cargar promociones', err);
      }
    });
  }
}
