import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { finalize } from 'rxjs';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';
import { Auth } from '../../core/services/auth';
import { NegocioService } from './services/negocio-services';
import { NegocioModel } from './models/negocio.model';
import { NegocioPacks } from './models/negocio-packs';
import { NegocioPromocion } from './models/negocio-promocion';
import { NegocioEventos } from './models/negocio-eventos';
import { NegocioServicios } from './models/negocio-servicios';

@Component({
  selector: 'app-negocio',
  standalone: true,
  imports: [CommonModule, Breadcrumbs, RouterLink, DatePipe],
  templateUrl: './negocio.html',
  styleUrl: './negocio.css',
})
export class NegocioComponent implements OnInit {

  private authService = inject(Auth);
  private negocioServices = inject(NegocioService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  user = this.authService.getUser();
  tourist = this.authService.getTourist();

  public negocio = signal<NegocioModel | null>(null);
  public negociopack = signal<NegocioPacks[]>([]);
  public negociopromocion = signal<NegocioPromocion[]>([]);
  public negocioevento = signal<NegocioEventos[]>([]);
  public negocioservicio = signal<NegocioServicios[]>([]);

  public mapaSeguroUrl: SafeResourceUrl = '';
  public galeriaFotos: { url_imagen: string }[] = [];
  
  // New parsed properties for Vitrina
  public telefono: string = '';
  public correo: string = '';
  public instagramUrl: string = '';
  public facebookUrl: string = '';
  public correoUrl: string = '';
  public telefonoUrl: string = '';
  public horariosAtencion: string = '';
  public ubicacionFisica: string = '';
  public referenciasGeograficas: string[] = [];

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.isLoading.set(true);

    this.route.paramMap.subscribe(params => {
      const idUrl = params.get('id'); 
      
      if (idUrl) {
        const id = Number(idUrl);
        
        this.cargarNegocio(id);
        this.cargarPacks(id);
        this.cargarEventos(id);
        this.cargarPromociones(id);
        this.cargarServicios(id);
      } else {
        this.errorMessage.set('No se especificó un ID de negocio válido.');
        this.isLoading.set(false);
      }
    });
  }

  cargarNegocio(id: number): void {
    this.negocioServices.getNegocio(id)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.negocio.set(response.data);

            const profile = response.data.profile;

            // Parse text_3: geolocalizaciones | Horario: ... | Dirección: ...
            const text3 = profile.text_3 || '';
            const parts = text3.split(' | Horario: ');
            const geolocPart = parts[0] || '';
            this.referenciasGeograficas = geolocPart && !geolocPart.startsWith('http')
              ? geolocPart.split(',').map((x: string) => x.trim()).filter(Boolean)
              : [];

            if (parts[1]) {
              const subParts = parts[1].split(' | Dirección: ');
              this.horariosAtencion = subParts[0] || '';
              this.ubicacionFisica = subParts[1] || '';
            } else {
              this.horariosAtencion = '';
              this.ubicacionFisica = '';
            }

            // Parse contact_details: telefono | correo
            const contact = profile.contact_details || '';
            const contactParts = contact.split('|');
            this.telefono = contactParts[0] || '';
            this.correo = contactParts[1] || '';

            // Parse social_media: instagram | facebook
            const social = profile.social_media || '';
            const socialParts = social.split('|');
            const insta = socialParts[0] || '';
            const fb = socialParts[1] || '';

            // Generate URLs
            this.instagramUrl = insta ? (insta.startsWith('http') ? insta : `https://instagram.com/${insta.replace('@', '')}`) : '';
            this.facebookUrl = fb ? (fb.startsWith('http') ? fb : `https://facebook.com/${fb}`) : '';
            this.correoUrl = this.correo ? `mailto:${this.correo}` : '';
            
            // Format phone URL: prefix is +56
            if (this.telefono) {
              this.telefonoUrl = `tel:${this.telefono}`;
            } else {
              this.telefonoUrl = '';
            }

            // Sanitización manual del iframe de mapas
            let urlMapa = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51378.1130638531!2d-71.1215119!3d-35.5891361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x966f8be0092bcbb1%3A0xc3f10f44f944bf91!2sVilches%2C%20San%20Clemente%2C%20Maule!5e0!3m2!1ses-419!2scl!4v1710384784910!5m2!1ses-419!2scl';
            if (text3.startsWith('http')) {
              urlMapa = text3;
            }
            this.mapaSeguroUrl = this.sanitizer.bypassSecurityTrustResourceUrl(urlMapa);

            // Estructuración manual del array plano para el carrusel
            const imagenes = response.data.profile.gallery_images || [];
            this.galeriaFotos = imagenes.map((url: string) => ({ url_imagen: url }));
          }
          this.checkLoadingStatus();
        },
        error: () => {
          this.errorMessage.set('Error al cargar los datos principales.');
          this.checkLoadingStatus();
        }
      });
  }

  cargarPacks(id: number): void {
    this.negocioServices.getPacks(id)
      .pipe(finalize(() => this.checkLoadingStatus()))
      .subscribe({
        next: (response) => {
          if (response.success) this.negociopack.set(response.data || []);
        },
        error: () => this.errorMessage.set('Error al cargar los packs.')
      });
  }

  cargarEventos(id: number): void {
    this.negocioServices.getEventos(id)
      .pipe(finalize(() => this.checkLoadingStatus()))
      .subscribe({
        next: (response) => {
          if (response.success) this.negocioevento.set(response.data || []);
        },
        error: () => this.errorMessage.set('Error al cargar los eventos.')
      });
  }

  cargarPromociones(id: number): void {
    this.negocioServices.getPromociones(id)
      .pipe(finalize(() => this.checkLoadingStatus()))
      .subscribe({
        next: (response) => {
          if (response.success) this.negociopromocion.set(response.data || []);
        },
        error: () => this.errorMessage.set('Error al cargar las promociones.')
      });
  }

  cargarServicios(id: number): void {
    this.negocioServices.getServicios(id)
      .pipe(finalize(() => this.checkLoadingStatus()))
      .subscribe({
        next: (response) => {
          if (response.success) this.negocioservicio.set(response.data || []);
        },
        error: () => this.errorMessage.set('Error al cargar los servicios.')
      });
  }

  private checkLoadingStatus(): void {
    if (this.negocio() !== null) {
      this.isLoading.set(false);
    }
  }
}