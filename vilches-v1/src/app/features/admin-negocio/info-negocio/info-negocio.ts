import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfoNegocioService } from './services/info-negocio.service';
import { Auth } from '../../../core/services/auth';

export interface InfoNegocioModel {
  nombre: string;
  categoria: string;
  slogan: string;
  descripcion: string;
  whatsapp: string;
  instagram: string;
  horaApertura: string;
  horaCierre: string;
  atractivos: string[];
}

@Component({
  selector: 'app-info-negocio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './info-negocio.html',
  styleUrl: './info-negocio.css'
})
export class InfoNegocioComponent implements OnInit {
  private infoNegocioService = inject(InfoNegocioService);
  private auth = inject(Auth);
  
  private idNegocio: number = 1;

  // Signal holding the active state of the business info form
  public infoNegocio = signal<InfoNegocioModel>({
    nombre: '',
    categoria: 'Alojamiento (Cabañas, Hostales, Camping)',
    slogan: '',
    descripcion: '',
    whatsapp: '',
    instagram: '',
    horaApertura: '',
    horaCierre: '',
    atractivos: []
  });

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.idNegocio = user?.business?.id || user?.business_id || 1;
    this.cargarDatosVitrina();
  }

  cargarDatosVitrina(): void {
    this.infoNegocioService.getInfoNegocio(this.idNegocio).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.infoNegocio.set({
            nombre: response.data.nombre || '',
            categoria: response.data.categoria || 'Alojamiento (Cabañas, Hostales, Camping)',
            slogan: response.data.slogan || '',
            descripcion: response.data.descripcion || '',
            whatsapp: response.data.whatsapp || '',
            instagram: response.data.instagram || '',
            horaApertura: response.data.horaApertura || '08:00',
            horaCierre: response.data.horaCierre || '20:00',
            atractivos: response.data.atractivos || []
          });
          console.log('✅ Datos de vitrina cargados con éxito:', response.data);
        }
      },
      error: (err) => console.error('Error al cargar datos de vitrina', err)
    });
  }

  addServicio(input: HTMLInputElement): void {
    const val = input.value.trim();
    if (!val) return;
    
    this.infoNegocio.update(info => ({
      ...info,
      atractivos: [...info.atractivos, val]
    }));
    
    input.value = '';
  }

  removeServicio(index: number): void {
    this.infoNegocio.update(info => ({
      ...info,
      atractivos: info.atractivos.filter((_, i) => i !== index)
    }));
  }

  guardarPerfil(): void {
    const payload = this.infoNegocio();
    console.log('💾 Guardando perfil de vitrina:', payload);
    this.infoNegocioService.updateInfoNegocio(this.idNegocio, payload).subscribe({
      next: (response) => {
        alert('✅ Perfil guardado e indexado con éxito.');
        console.log('✅ Respuesta del servidor:', response);
      },
      error: (err) => {
        console.error('Error al guardar el perfil', err);
        alert('❌ Ocurrió un error al guardar los cambios.');
      }
    });
  }
}
