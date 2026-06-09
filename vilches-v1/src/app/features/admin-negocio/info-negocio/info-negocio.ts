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
  referenciaGeografica: string;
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
    categoria: 'Hostales',
    slogan: '',
    descripcion: '',
    whatsapp: '',
    instagram: '',
    horaApertura: '',
    horaCierre: '',
    atractivos: [],
    referenciaGeografica: ''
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
          const raw = response.data;

          // Mapear category_id a string
          let categoriaString = 'Hostales';
          const catId = Number(raw.category_id);
          if (catId === 1) categoriaString = 'Hostales';
          else if (catId === 2) categoriaString = 'Refugios';
          else if (catId === 3) categoriaString = 'Cabañas';
          else if (catId === 4) categoriaString = 'Centros de turismo';
          else if (catId === 5) categoriaString = 'Operadores turísticos';
          else if (catId === 6) categoriaString = 'Guías';
          else if (catId === 7) categoriaString = 'Servicios de alimentación';
          else if (catId === 8) categoriaString = 'Viñedos';

          // Mapear atractivos (text_2) a string[]
          const atractivosArray = raw.text_2 
            ? raw.text_2.split(',').map((x: string) => x.trim()).filter((x: string) => x !== '')
            : [];

          // Mapear text_3 (geografía y horarios)
          const parts = (raw.text_3 || '').split(' | Horario: ');
          const ref = parts[0] || '';
          let openHour = '08:00';
          let closeHour = '20:00';
          if (parts[1]) {
            const hoursParts = parts[1].split(' a ');
            if (hoursParts[0]) openHour = hoursParts[0].trim();
            if (hoursParts[1]) closeHour = hoursParts[1].trim();
          }

          this.infoNegocio.set({
            nombre: raw.title || '',
            categoria: categoriaString,
            slogan: raw.header || '',
            descripcion: raw.text_1 || '',
            whatsapp: raw.contact_details || '',
            instagram: raw.social_media || '',
            horaApertura: openHour,
            horaCierre: closeHour,
            atractivos: atractivosArray,
            referenciaGeografica: ref
          });
          console.log('✅ Datos de vitrina cargados con éxito:', raw);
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
    const info = this.infoNegocio();

    // Mapear categoría string a category_id
    let catId = 1;
    switch (info.categoria) {
      case 'Hostales': catId = 1; break;
      case 'Refugios': catId = 2; break;
      case 'Cabañas': catId = 3; break;
      case 'Centros de turismo': catId = 4; break;
      case 'Operadores turísticos': catId = 5; break;
      case 'Guías': catId = 6; break;
      case 'Servicios de alimentación': catId = 7; break;
      case 'Viñedos': catId = 8; break;
    }

    // Unir atractivos por coma
    const text2 = info.atractivos.join(', ');

    // Combinar referencia geográfica y horarios en text_3
    const text3 = info.referenciaGeografica + (info.horaApertura && info.horaCierre ? ' | Horario: ' + info.horaApertura + ' a ' + info.horaCierre : '');

    // Construir el payload del backend
    const payload = {
      category_id: catId,
      title: info.nombre,
      header: info.slogan,
      text_1: info.descripcion,
      text_2: text2 || null,
      text_3: text3 || null,
      contact_details: info.whatsapp || null,
      social_media: info.instagram || null
    };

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
