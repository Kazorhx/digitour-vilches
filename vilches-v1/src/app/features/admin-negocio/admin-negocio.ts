import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DetalleTuristaService } from '../organizacion/detalle-turista.service';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-admin-negocio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-negocio.html',
  styleUrl: './admin-negocio.css'
})
export class AdminNegocio implements OnInit {

  private service = inject(DetalleTuristaService);
  private auth = inject(Auth);
  
  public businessId: number = 1;
  public negocioData = signal<any>(null);
  message_role: string = '';

  ngOnInit(): void
  {
    this.message_role = history.state.message;

    setTimeout(() => {
      this.message_role = '';
    }, 3000);

    const user = this.auth.getUser()();
    console.log('DEBUG: AdminNegocio logged in user object:', user);
    
    // Resolve business ID checking nested relationship or flat ID
    this.businessId = user?.business?.id || user?.business_id || 1;
    console.log('DEBUG: AdminNegocio resolved businessId:', this.businessId);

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
