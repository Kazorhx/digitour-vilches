import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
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
export class NegocioComponent implements OnInit, OnDestroy {

  private authService = inject(Auth);
  private negocioServices = inject(NegocioService);
  private sanitizer = inject(DomSanitizer);
  private route = inject(ActivatedRoute);

  user = this.authService.getUser();
  tourist = this.authService.getTourist();

  public negocio = signal<NegocioModel | null>(null);
  public negociopromocion = signal<NegocioPromocion[]>([]);
  public negociopack = signal<NegocioPacks[]>([]);
  public negocioevento = signal<NegocioEventos[]>([]);
  public negocioservicio = signal<NegocioServicios[]>([]);

  public mapaSeguroUrl: SafeResourceUrl = '';
  public galeriaFotos: { url_imagen: string }[] = [];

  private intervalId: any;

  // New parsed properties for Vitrina
  public telefono: string = '';
  public correo: string = '';
  public instagramUrl: string = '';
  public facebookUrl: string = '';
  public correoUrl: string = '';
  public telefonoUrl: string = '';
  public horariosAtencion: string = '';
  public ubicacionFisica: string = '';
  public referenciasGeograficas: string = '';

  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.isLoading.set(true);

    this.route.paramMap.subscribe(params => {
      const idUrl = params.get('id'); 
      
      if (idUrl) {
        const id = Number(idUrl);
        
        this.cargarNegocio(id);
        this.cargarPromociones(id);
        this.cargarPacks(id);
        this.cargarEventos(id);
        this.cargarServicios(id);
      } else {
        this.errorMessage.set('No se especificó un ID de negocio válido.');
        this.isLoading.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  cargarNegocio(id: number): void {
    this.negocioServices.getNegocio(id)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.negocio.set(response.data);
            
            const profile = response.data.profile;

            // ======= CONFIGURACIÓN REAL DEL MAPA =======
            // URL por defecto limpia y real de Google Maps (Iframe vacío/estándar)
            let urlMapa = 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d50000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2s';

            if (profile.text_3) {
              this.horariosAtencion = profile.text_3.opening_hours || '';
              this.ubicacionFisica = profile.text_3.physical_address || '';
              
              // Guardamos lo que viene de la API. Si viene vacío, le inyectamos tu coordenada por defecto
              this.referenciasGeograficas = profile.text_3.geolocation_reference || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.2329300801252!2d-71.20658327335408!3d-35.597320410651236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96659d66992a3bd3%3A0xd8be32504c7bbb24!2sVilches%2C%20San%20Clemente%2C%20Maule%2C%20Chile!5e0!3m2!1ses!2sus!4v1781628458306!5m2!1ses!2sus';

              // Asignamos directamente al mapa el valor que quedó en referenciasGeograficas
              urlMapa = this.referenciasGeograficas;

            } else {
              this.horariosAtencion = '';
              this.ubicacionFisica = '';
              
              // Si ni siquiera existe text_3, también forzamos tu mapa por defecto para que la pantalla no quede en blanco
              this.referenciasGeograficas = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.2329300801252!2d-71.20658327335408!3d-35.597320410651236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96659d66992a3bd3%3A0xd8be32504c7bbb24!2sVilches%2C%20San%20Clemente%2C%20Maule%2C%20Chile!5e0!3m2!1ses!2sus!4v1781628458306!5m2!1ses!2sus';
              urlMapa = this.referenciasGeograficas;
            }

            // Sanitizamos la URL final limpia para el iframe
            this.mapaSeguroUrl = this.sanitizer.bypassSecurityTrustResourceUrl(urlMapa);
            // ===================================================

            // 2. Asignar datos de contacto de forma directa
            if (profile.contact_details) {
              this.telefono = profile.contact_details.phone || '';
              this.correo = profile.contact_details.email || '';
              
              this.correoUrl = this.correo ? `mailto:${this.correo}` : '';
              this.telefonoUrl = this.telefono ? `${this.telefono}` : '';
            }

            // 3. Redirecciones y links de redes sociales de forma directa
            if (profile.social_media) {
              const insta = profile.social_media.instagram || '';
              const fb = profile.social_media.facebook || '';

              this.instagramUrl = insta ? (insta.startsWith('http') ? insta : `https://instagram.com/${insta.replace('@', '')}`) : '';
              this.facebookUrl = fb ? (fb.startsWith('http') ? fb : `https://facebook.com/${fb}`) : '';
            }

            // Carrusel de fotos
            const imagenes = profile.gallery_images || [];
            let fotosMapeadas = imagenes.map((url: string) => ({ url_imagen: url }));

            if (fotosMapeadas.length > 0 && fotosMapeadas.length < 4) {
              while (fotosMapeadas.length < 6) {
                fotosMapeadas = [...fotosMapeadas, ...fotosMapeadas];
              }
            }
            this.galeriaFotos = fotosMapeadas;

            this.iniciarAutoplay();
          }
          this.checkLoadingStatus();
        },
        error: () => {
          this.errorMessage.set('Error al cargar los datos principales.');
          this.checkLoadingStatus();
        }
      });
  }

  private iniciarAutoplay(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = setInterval(() => {
      this.siguienteFoto();
    }, 3000); // 3000ms = 3 segundos
  }

  siguienteFoto(): void {
    if (this.galeriaFotos.length > 0) {
      const primera = this.galeriaFotos.shift();
      if (primera) {
        this.galeriaFotos.push(primera);
      }
    }
  }

  anteriorFoto(): void {
    if (this.galeriaFotos.length > 0) {
      const ultima = this.galeriaFotos.pop();
      if (ultima) {
        this.galeriaFotos.unshift(ultima);
      }
    }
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
          if (response.success && response.data) {
            // Transformamos cada evento para corregir el formato de la fecha
            const eventosMapeados = response.data.map((evento: any) => {
              if (evento.event_datetime && typeof evento.event_datetime === 'string') {
                // El formato que llega es "13/08/2026 18:10:00"
                const [datePart, timePart] = evento.event_datetime.split(' ');
                const [day, month, year] = datePart.split('/');
                
                // Lo convertimos a un formato estándar YYYY-MM-DDTHH:mm:ss que JavaScript sí acepta
                evento.event_datetime = new Date(`${year}-${month}-${day}T${timePart}`);
              }
              return evento;
            });

            this.negocioevento.set(eventosMapeados);
          } else {
            this.negocioevento.set([]);
          }
        },
        error: () => this.errorMessage.set('Error al cargar los eventos.')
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