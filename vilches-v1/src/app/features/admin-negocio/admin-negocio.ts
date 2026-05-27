import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';

@Component({
  selector: 'app-admin-negocio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-negocio.html',
  styleUrl: './admin-negocio.css'
})
export class AdminNegocio implements OnInit {

  private service = inject(DetalleTuristaService);
  public businessId: number = 1;
  public negocioData = signal<any>(null);
  message_role: string = '';

  ngOnInit(): void
  {
    this.message_role = history.state.message;

    setTimeout(() => {
      this.message_role = '';
    }, 3000);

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
