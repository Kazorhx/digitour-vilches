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
  otrosServicios: string;
  telefono: string;
  correo: string;
  instagram: string;
  facebook: string;
  horariosAtencion: string;
  ubicacionFisica: string;
  referenciasGeograficas: string[];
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
    otrosServicios: '',
    telefono: '',
    correo: '',
    instagram: '',
    facebook: '',
    horariosAtencion: '',
    ubicacionFisica: '',
    referenciasGeograficas: []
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

          // Mapear otros servicios (text_2) a string
          const otrosServiciosText = raw.text_2 || '';

          // Mapear text_3 (referencias geográficas, horarios de atención, ubicación física escrita)
          // Formato esperado en BD: geoloc1, geoloc2 | Horario: <horariosAtencion> | Dirección: <ubicacionFisica>
          const parts = (raw.text_3 || '').split(' | Horario: ');
          const geolocPart = parts[0] || '';
          const referenciasGeograficasArray = geolocPart
            ? geolocPart.split(',').map((x: string) => x.trim()).filter((x: string) => x !== '')
            : [];

          let horariosText = '';
          let ubicacionText = '';
          if (parts[1]) {
            const subParts = parts[1].split(' | Dirección: ');
            horariosText = subParts[0] || '';
            ubicacionText = subParts[1] || '';
          }

          // Mapear contact_details (telefono | correo)
          const contactParts = (raw.contact_details || '').split('|');
          const telefonoText = contactParts[0] || '';
          const correoText = contactParts[1] || '';

          // Mapear social_media (instagram | facebook)
          const socialParts = (raw.social_media || '').split('|');
          const instagramText = socialParts[0] || '';
          const facebookText = socialParts[1] || '';

          this.infoNegocio.set({
            nombre: raw.title || '',
            categoria: categoriaString,
            slogan: raw.header || '',
            descripcion: raw.text_1 || '',
            otrosServicios: otrosServiciosText,
            telefono: telefonoText,
            correo: correoText,
            instagram: instagramText,
            facebook: facebookText,
            horariosAtencion: horariosText,
            ubicacionFisica: ubicacionText,
            referenciasGeograficas: referenciasGeograficasArray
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
      referenciasGeograficas: [...info.referenciasGeograficas, val]
    }));
    
    input.value = '';
  }

  removeServicio(index: number): void {
    this.infoNegocio.update(info => ({
      ...info,
      referenciasGeograficas: info.referenciasGeograficas.filter((_, i) => i !== index)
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

    // Unir referencias geográficas
    const geolocalizaciones = info.referenciasGeograficas.join(', ');

    // Combinar referencias geográficas, horarios y dirección física en text_3
    const text3 = geolocalizaciones + ' | Horario: ' + (info.horariosAtencion || '') + ' | Dirección: ' + (info.ubicacionFisica || '');

    // Formatear contact_details y social_media
    const contactDetails = (info.telefono || '') + '|' + (info.correo || '');
    const socialMedia = (info.instagram || '') + '|' + (info.facebook || '');

    // Construir el payload del backend
    const payload = {
      category_id: catId,
      title: info.nombre,
      header: info.slogan || null,
      text_1: info.descripcion || null,
      text_2: info.otrosServicios || null,
      text_3: text3 || null,
      contact_details: contactDetails || null,
      social_media: socialMedia || null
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
