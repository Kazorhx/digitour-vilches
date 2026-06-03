import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetalleTuristaService } from '../../organizacion/detalle-turista.service';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-multimedia-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './multimedia-negocio.html',
  styleUrl: './multimedia-negocio.css'
})
export class MultimediaNegocioComponent implements OnInit {

  private service = inject(DetalleTuristaService);
  private auth = inject(Auth);
  
  public businessId: number = 1;
  public negocioData = signal<any>(null);

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.businessId = user?.business?.id || user?.business_id || 1;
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
