import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetalleTuristaService } from '../../organizacion/detalle-turista.service';

@Component({
  selector: 'app-multimedia-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './multimedia-negocio.html',
  styleUrl: './multimedia-negocio.css'
})
export class MultimediaNegocioComponent implements OnInit {

  private service = inject(DetalleTuristaService);
  public businessId: number = 1;
  public negocioData = signal<any>(null);

  ngOnInit(): void {
    this.cargarDatosNegocio();
  }

  cargarDatosNegocio(): void {
    this.service.getBusiness(this.businessId).subscribe({
      next: (data) => {
        this.negocioData.set(data);
      },
      error: (err) => {
        console.error('Error al cargar datos del negocio:', err);
      }
    });
  }
}
