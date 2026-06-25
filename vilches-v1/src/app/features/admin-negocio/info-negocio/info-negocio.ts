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

  // Objeto mutable para el formulario
  public formModel: InfoNegocioModel = {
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
  };
  
  // Signal holding the active state of the business info form
  public infoNegocio = signal<InfoNegocioModel>(this.formModel);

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
          const profile = raw.profile || raw;

          // Mapear category_id a string
          let catId: number | null = null;
          if (raw.category_id !== undefined && raw.category_id !== null) {
            catId = Number(raw.category_id);
          } else if (raw.profile && raw.profile.category_id !== undefined && raw.profile.category_id !== null) {
            catId = Number(raw.profile.category_id);
          } else if (raw.category) {
            if (typeof raw.category === 'object' && raw.category.id) {
              catId = Number(raw.category.id);
            } else if (typeof raw.category === 'number') {
              catId = raw.category;
            }
          }

          let categoriaString = 'Hostales';
          if (catId === 1) categoriaString = 'Hostales';
          else if (catId === 2) categoriaString = 'Refugios';
          else if (catId === 3) categoriaString = 'Cabañas';
          else if (catId === 4) categoriaString = 'Centros de turismo';
          else if (catId === 5) categoriaString = 'Operadores turísticos';
          else if (catId === 6) categoriaString = 'Guías';
          else if (catId === 7) categoriaString = 'Servicios de alimentación';
          else if (catId === 8) categoriaString = 'Viñedos';
          else if (raw.category && typeof raw.category === 'string') {
            categoriaString = raw.category;
          } else if (raw.profile && raw.profile.category && typeof raw.profile.category === 'string') {
            categoriaString = raw.profile.category;
          }

          // Mapear otros servicios (text_2) a string
          const otrosServiciosText = profile.text_2 || '';

          // Mapear text_3 (referencias geográficas, horarios de atención, ubicación física escrita)
          let referenciasGeograficasArray: string[] = [];
          let horariosText = '';
          let ubicacionText = '';

          if (profile.text_3) {
            if (typeof profile.text_3 === 'object') {
              horariosText = profile.text_3.opening_hours || '';
              ubicacionText = profile.text_3.physical_address || '';
              const geolocPart = profile.text_3.geolocation_reference || '';
              referenciasGeograficasArray = geolocPart
                ? geolocPart.split(',').map((x: string) => x.trim()).filter((x: string) => x !== '')
                : [];
            } else if (typeof profile.text_3 === 'string') {
              const parts = profile.text_3.split(' | Horario: ');
              const geolocPart = parts[0] || '';
              referenciasGeograficasArray = geolocPart
                ? geolocPart.split(',').map((x: string) => x.trim()).filter((x: string) => x !== '')
                : [];

              if (parts[1]) {
                const subParts = parts[1].split(' | Dirección: ');
                horariosText = subParts[0] || '';
                ubicacionText = subParts[1] || '';
              }
            }
          }

          // Mapear contact_details (telefono | correo)
          let telefonoText = '';
          let correoText = '';
          if (profile.contact_details) {
            if (typeof profile.contact_details === 'object') {
              telefonoText = profile.contact_details.phone || '';
              correoText = profile.contact_details.email || '';
            } else if (typeof profile.contact_details === 'string') {
              const contactParts = profile.contact_details.split('|');
              telefonoText = contactParts[0] || '';
              correoText = contactParts[1] || '';
            }
          }

          // Estandarizar telefonoText quitando el prefijo +569, +56 o 569 para mostrar solo el número de 8 dígitos en el input
          let cleanPhone = telefonoText.replace(/\s+/g, '');
          if (cleanPhone.startsWith('+569')) {
            cleanPhone = cleanPhone.substring(4);
          } else if (cleanPhone.startsWith('+56')) {
            cleanPhone = cleanPhone.substring(3);
          } else if (cleanPhone.startsWith('569')) {
            cleanPhone = cleanPhone.substring(3);
          } else if (cleanPhone.startsWith('9') && cleanPhone.length === 9) {
            cleanPhone = cleanPhone.substring(1);
          }
          telefonoText = cleanPhone;

          // Mapear social_media (instagram | facebook)
          let instagramText = '';
          let facebookText = '';
          if (profile.social_media) {
            if (typeof profile.social_media === 'object') {
              instagramText = profile.social_media.instagram || '';
              facebookText = profile.social_media.facebook || '';
            } else if (typeof profile.social_media === 'string') {
              const socialParts = profile.social_media.split('|');
              instagramText = socialParts[0] || '';
              facebookText = socialParts[1] || '';
            }
          }

          this.formModel = {
            nombre: profile.title || raw.title || '',
            categoria: categoriaString,
            slogan: profile.header || raw.header || '',
            descripcion: profile.text_1 || raw.text_1 || '',
            otrosServicios: otrosServiciosText,
            telefono: telefonoText,
            correo: correoText,
            instagram: instagramText,
            facebook: facebookText,
            horariosAtencion: horariosText,
            ubicacionFisica: ubicacionText,
            referenciasGeograficas: referenciasGeograficasArray
          };
          this.infoNegocio.set({ ...this.formModel });
          console.log('✅ Datos de vitrina cargados con éxito:', raw);
        }
      },
      error: (err) => console.error('Error al cargar datos de vitrina', err)
    });
  }

  addServicio(input: HTMLInputElement): void {
    const val = input.value.trim();
    if (!val) return;
    
    this.formModel.referenciasGeograficas = [...this.formModel.referenciasGeograficas, val];
    this.infoNegocio.set({ ...this.formModel });
    
    input.value = '';
  }

  removeServicio(index: number): void {
    this.formModel.referenciasGeograficas = this.formModel.referenciasGeograficas.filter((_, i) => i !== index);
    this.infoNegocio.set({ ...this.formModel });
  }

  onPhoneInput(event: any): void {
    const val = event.target.value;
    const clean = val.replace(/\D/g, '').substring(0, 8);
    this.formModel.telefono = clean;
    event.target.value = clean;
  }

  guardarPerfil(): void {
    const info = this.formModel;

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

    // Estandarizar el teléfono para enviarlo al backend siempre con +569 y 8 dígitos adicionales
    let phoneVal = info.telefono ? info.telefono.replace(/\D/g, '') : '';
    if (phoneVal.length > 0) {
      phoneVal = '+569' + phoneVal;
    }

    // Construir el payload del backend usando la estructura de objetos
    const payload = {
      category_id: catId,
      title: info.nombre,
      header: info.slogan || null,
      text_1: info.descripcion || null,
      text_2: info.otrosServicios || null,
      text_3: {
        geolocation_reference: geolocalizaciones,
        opening_hours: info.horariosAtencion || '',
        physical_address: info.ubicacionFisica || ''
      },
      contact_details: {
        phone: phoneVal,
        email: info.correo || ''
      },
      social_media: {
        instagram: info.instagram || '',
        facebook: info.facebook || ''
      }
    };

    console.log('💾 Guardando perfil de vitrina:', payload);
    this.infoNegocioService.updateInfoNegocio(this.idNegocio, payload).subscribe({
      next: (response) => {
        alert('✅ Perfil guardado e indexado con éxito.');
        console.log('✅ Respuesta del servidor:', response);
      },
      error: (err) => {
        console.error('Error al guardar el perfil', err);
        let errorMsg = '❌ Ocurrió un error al guardar los cambios.';
        if (err && err.error) {
          if (err.error.errors) {
            errorMsg += '\nDetalles: ' + JSON.stringify(err.error.errors, null, 2);
          } else if (err.error.message) {
            errorMsg += '\nDetalles: ' + err.error.message;
          }
        }
        alert(errorMsg);
      }
    });
  }
}
