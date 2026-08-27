import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfoNegocioService } from './services/info-negocio.service';
import { Auth } from '../../../core/services/auth';
import { WysiwygEditorComponent } from '../../../shared/components/wysiwyg-editor/wysiwyg-editor';

declare var Swal: any;

export interface InfoNegocioModel {
  nombre: string;
  categoria: string;
  slogan: string;
  descripcion: string;
  otrosServicios: string;
  whatsapp: string;
  telefonoContacto: string;
  correo: string;
  instagram: string;
  facebook: string;
  horariosAtencion: string;
  ubicacionFisica: string;
  geolocalizacion: string;
  referenciasGeograficas?: string[];
}

@Component({
  selector: 'app-info-negocio',
  standalone: true,
  imports: [CommonModule, FormsModule, WysiwygEditorComponent],
  templateUrl: './info-negocio.html',
  styleUrl: './info-negocio.css'
})
export class InfoNegocioComponent implements OnInit {
  private infoNegocioService = inject(InfoNegocioService);
  private auth = inject(Auth);
  
  private idNegocio: number = 1;

  public alertMessage = signal<{ text: string; type: 'success' | 'danger' | 'warning' | 'info'; icon: string } | null>(null);
  public mostrarAyudaMapa = signal<boolean>(false);

  toggleAyudaMapa(event: MouseEvent): void {
    event.stopPropagation();
    this.mostrarAyudaMapa.update(val => !val);
  }

  mostrarAlerta(text: string, type: 'success' | 'danger' | 'warning' | 'info' = 'success'): void {
    const icons = {
      success: 'ri-checkbox-circle-fill',
      danger: 'ri-error-warning-fill',
      warning: 'ri-alert-fill',
      info: 'ri-information-fill'
    };
    this.alertMessage.set({
      text,
      type,
      icon: icons[type] || icons.info
    });
    setTimeout(() => {
      this.alertMessage.set(null);
    }, 6000);
  }

  // Objeto mutable para el formulario
  public formModel: InfoNegocioModel = {
    nombre: '',
    categoria: 'Hostales',
    slogan: '',
    descripcion: '',
    otrosServicios: '',
    whatsapp: '',
    telefonoContacto: '',
    correo: '',
    instagram: '',
    facebook: '',
    horariosAtencion: '',
    ubicacionFisica: '',
    geolocalizacion: '',
    referenciasGeograficas: []
  };
  
  // Signal holding the active state of the business info form
  public infoNegocio = signal<InfoNegocioModel>(this.formModel);

  private extraer8Digitos(tel: string): string {
    if (!tel) return '';
    let clean = tel.replace(/\s+/g, '').replace(/\D/g, '');
    if (clean.startsWith('569') && clean.length >= 11) {
      clean = clean.substring(3);
    } else if (clean.startsWith('56') && clean.length >= 10) {
      clean = clean.substring(2);
    } else if (clean.startsWith('9') && clean.length === 9) {
      clean = clean.substring(1);
    }
    return clean.substring(0, 8);
  }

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

          // Mapear text_3 (geolocalización, horarios de atención, ubicación física escrita)
          let geolocString = '';
          let horariosText = '';
          let ubicacionText = '';

          if (profile.text_3) {
            if (typeof profile.text_3 === 'object') {
              horariosText = profile.text_3.opening_hours || '';
              ubicacionText = profile.text_3.physical_address || '';
              geolocString = profile.text_3.geolocation_reference || '';
            } else if (typeof profile.text_3 === 'string') {
              const parts = profile.text_3.split(' | Horario: ');
              geolocString = parts[0] || '';

              if (parts[1]) {
                const subParts = parts[1].split(' | Dirección: ');
                horariosText = subParts[0] || '';
                ubicacionText = subParts[1] || '';
              }
            }
          }

          // Mapear contact_details (phone: WhatsApp | call_phone: Teléfono llamadas | email: correo)
          let whatsappText = '';
          let telefonoContactoText = '';
          let correoText = '';
          if (profile.contact_details) {
            if (typeof profile.contact_details === 'object') {
              whatsappText = this.extraer8Digitos(profile.contact_details.phone || '');
              telefonoContactoText = this.extraer8Digitos(profile.contact_details.call_phone || '');
              correoText = profile.contact_details.email || '';
            } else if (typeof profile.contact_details === 'string') {
              const contactParts = profile.contact_details.split('|');
              whatsappText = this.extraer8Digitos(contactParts[0] || '');
              correoText = contactParts[1] || '';
            }
          }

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
            whatsapp: whatsappText,
            telefonoContacto: telefonoContactoText,
            correo: correoText,
            instagram: instagramText,
            facebook: facebookText,
            horariosAtencion: horariosText,
            ubicacionFisica: ubicacionText,
            geolocalizacion: geolocString,
            referenciasGeograficas: geolocString ? [geolocString] : []
          };
          this.infoNegocio.set({ ...this.formModel });
          console.log('✅ Datos de vitrina cargados con éxito:', raw);
        }
      },
      error: (err) => console.error('Error al cargar datos de vitrina', err)
    });
  }

  onWhatsAppInput(event: any): void {
    const val = event.target.value;
    const clean = val.replace(/\D/g, '').substring(0, 8);
    this.formModel.whatsapp = clean;
    event.target.value = clean;
  }

  onTelefonoContactoInput(event: any): void {
    const val = event.target.value;
    const clean = val.replace(/\D/g, '').substring(0, 8);
    this.formModel.telefonoContacto = clean;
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

    // Estandarizar teléfonos para enviarlos al backend con 569 y 8 dígitos
    const whatsappVal = info.whatsapp ? info.whatsapp.replace(/\D/g, '') : '';
    const callPhoneVal = info.telefonoContacto ? info.telefonoContacto.replace(/\D/g, '') : '';

    // Construir el payload del backend usando la estructura de objetos
    const payload = {
      category_id: catId,
      title: info.nombre,
      header: info.slogan || null,
      text_1: info.descripcion || null,
      text_2: info.otrosServicios || null,
      text_3: {
        geolocation_reference: info.geolocalizacion || '',
        opening_hours: info.horariosAtencion || '',
        physical_address: info.ubicacionFisica || ''
      },
      contact_details: {
        phone: whatsappVal.length > 0 ? ('569' + whatsappVal) : null,
        call_phone: callPhoneVal.length > 0 ? ('569' + callPhoneVal) : null,
        email: info.correo ? info.correo.trim() : null
      },
      social_media: {
        instagram: info.instagram || '',
        facebook: info.facebook || ''
      }
    };

    console.log('💾 Guardando perfil de vitrina:', payload);
    this.infoNegocioService.updateInfoNegocio(this.idNegocio, payload).subscribe({
      next: (response) => {
        this.mostrarAlerta('Perfil guardado e indexado con éxito.', 'success');
        console.log('✅ Respuesta del servidor:', response);
      },
      error: (err) => {
        console.error('Error al guardar el perfil', err);
        let errorMsg = 'Ocurrió un error al guardar los cambios.';
        if (err && err.error) {
          if (err.error.errors) {
            const details = Object.values(err.error.errors).flat().join('\n');
            if (details) errorMsg += '\n' + details;
          } else if (err.error.message) {
            errorMsg += '\n' + err.error.message;
          }
        }
        this.mostrarAlerta(errorMsg, 'danger');
      }
    });
  }
}
