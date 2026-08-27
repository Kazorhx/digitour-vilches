import { Component, OnInit, inject, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultimediaService } from './services/multimedia.service';
import { DetalleTuristaService } from '../../organizacion/detalle-turista.service';
import { Auth } from '../../../core/services/auth';
import { Api } from '../../../core/services/api';

@Component({
  selector: 'app-multimedia-negocio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './multimedia-negocio.html',
  styleUrl: './multimedia-negocio.css'
})
export class MultimediaNegocioComponent implements OnInit {

  private multimediaService = inject(MultimediaService);
  private detalleTuristaService = inject(DetalleTuristaService);
  private auth = inject(Auth);
  private api = inject(Api);

  @ViewChild('portadaInput') portadaInput!: ElementRef<HTMLInputElement>;
  @ViewChild('galeriaInput') galeriaInput!: ElementRef<HTMLInputElement>;

  public businessId: number = 1;

  // Profile data
  public negocioData = signal<any>(null);
  public headerImageUrl = signal<string>('');
  public galleryImages = signal<string[]>([]);
  public portadaCacheBuster = signal<number>(Date.now());

  // Loading states
  public isLoading = signal<boolean>(true);
  public isUploadingPortada = signal<boolean>(false);
  public isUploadingGallery = signal<boolean>(false);
  public deletingImageUrl = signal<string | null>(null);

  // Portada local preview (before upload)
  public portadaPreviewUrl = signal<string | null>(null);
  public portadaFile: File | null = null;

  // Drag & drop states
  public isDraggingPortada = signal<boolean>(false);
  public isDraggingGallery = signal<boolean>(false);

  // Toast
  public toastMessage: string | null = null;
  public toastType: 'success' | 'danger' | 'info' | 'warning' = 'success';

  // Delete confirmation modal
  public showDeleteModal = signal<boolean>(false);
  public imageToDelete = signal<string | null>(null);

  ngOnInit(): void {
    const user = this.auth.getUser()();
    this.businessId = user?.business?.id || user?.business_id || 1;
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.isLoading.set(true);
    this.detalleTuristaService.getBusiness(this.businessId).subscribe({
      next: (data) => {
        // Fetch raw business data to get the real slogan without fallback
        this.api.get<any>(`/businesses/${this.businessId}/public-profile`).subscribe({
          next: (rawRes) => {
            const rawData = rawRes?.data || rawRes || {};
            const realSlogan = rawData.header || '';
            if (data && data.profile) {
              data.profile.header = realSlogan;
            }
            this.negocioData.set(data);
            const profile = data?.profile || {};
            this.headerImageUrl.set(profile.header_image_url || '');
            this.portadaCacheBuster.set(Date.now());
            this.galleryImages.set(profile.gallery_images || []);
            this.isLoading.set(false);
          },
          error: (err) => {
            console.error('Error fetching raw public profile for slogan:', err);
            this.negocioData.set(data);
            const profile = data?.profile || {};
            this.headerImageUrl.set(profile.header_image_url || '');
            this.portadaCacheBuster.set(Date.now());
            this.galleryImages.set(profile.gallery_images || []);
            this.isLoading.set(false);
          }
        });
      },
      error: (err) => {
        console.error('Error al cargar datos del negocio:', err);
        this.isLoading.set(false);
        this.showToast('Error al cargar los datos del negocio.', 'danger');
      }
    });
  }

  // ── PORTADA ─────────────────────────────────────────────

  triggerPortadaInput(): void {
    this.portadaInput?.nativeElement?.click();
  }

  onPortadaSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      // Validar tipo
      if (!file.type.startsWith('image/')) {
        this.showToast('Solo se permiten archivos de imagen (JPG, PNG, WebP).', 'danger');
        return;
      }
      // Validar tamaño (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('La imagen no debe superar los 5MB.', 'danger');
        return;
      }

      this.portadaFile = file;
      // Create local preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.portadaPreviewUrl.set(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  subirPortada(): void {
    if (!this.portadaFile) {
      this.showToast('Selecciona una imagen primero.', 'info');
      return;
    }

    this.isUploadingPortada.set(true);
    this.multimediaService.uploadHeaderImage(this.businessId, this.portadaFile).subscribe({
      next: (response) => {
        this.showToast('Imagen de portada actualizada con éxito.', 'success');
        // Reload all data from backend to ensure the header image updates correctly
        this.cargarDatos();
        this.portadaPreviewUrl.set(null);
        this.portadaFile = null;
        this.isUploadingPortada.set(false);
        // Reset input
        if (this.portadaInput?.nativeElement) {
          this.portadaInput.nativeElement.value = '';
        }
      },
      error: (err) => {
        console.error('Error al subir portada:', err);
        if (err.status !== 401) {
          this.showToast('Error al subir la imagen de portada. Intenta nuevamente.', 'danger');
          this.isUploadingPortada.set(false);
        }
      }
    });
  }

  resetPortada(): void {
    this.portadaPreviewUrl.set(null);
    this.portadaFile = null;
    if (this.portadaInput?.nativeElement) {
      this.portadaInput.nativeElement.value = '';
    }
  }

  // ── GALERÍA ─────────────────────────────────────────────

  triggerGaleriaInput(): void {
    if (this.galleryImages().length >= 20) {
      this.showToast('Has alcanzado el límite máximo de 20 imágenes en la galería.', 'warning');
      return;
    }
    this.galeriaInput?.nativeElement?.click();
  }

  onGalleryFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];

      if (this.galleryImages().length >= 20) {
        this.showToast('Has alcanzado el límite máximo de 20 imágenes en la galería.', 'warning');
        return;
      }

      if (!file.type.startsWith('image/')) {
        this.showToast('Solo se permiten archivos de imagen (JPG, PNG, WebP).', 'danger');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('La imagen no debe superar los 5MB.', 'danger');
        return;
      }

      this.isUploadingGallery.set(true);
      this.multimediaService.uploadGalleryImage(this.businessId, file).subscribe({
        next: (response) => {
          this.showToast('Imagen agregada a la galería con éxito.', 'success');
          // Reload gallery data
          this.cargarDatos();
          this.isUploadingGallery.set(false);
          if (this.galeriaInput?.nativeElement) {
            this.galeriaInput.nativeElement.value = '';
          }
        },
        error: (err) => {
          console.error('Error al subir imagen a galería:', err);
          if (err.status !== 401) {
            this.showToast('Error al subir la imagen a la galería. Intenta nuevamente.', 'danger');
            this.isUploadingGallery.set(false);
          }
        }
      });
    }
  }

  // ── ELIMINAR IMAGEN ─────────────────────────────────────

  abrirConfirmacionEliminar(imageUrl: string): void {
    this.imageToDelete.set(imageUrl);
    this.showDeleteModal.set(true);
  }

  cancelarEliminar(): void {
    this.showDeleteModal.set(false);
    this.imageToDelete.set(null);
  }

  confirmarEliminar(): void {
    const url = this.imageToDelete();
    if (!url) return;

    this.showDeleteModal.set(false);
    this.deletingImageUrl.set(url);

    this.multimediaService.deleteGalleryImage(this.businessId, url).subscribe({
      next: () => {
        this.showToast('Imagen eliminada de la galería.', 'success');
        // Remove from local array
        const current = this.galleryImages();
        this.galleryImages.set(current.filter(img => img !== url));
        this.deletingImageUrl.set(null);
        this.imageToDelete.set(null);
      },
      error: (err) => {
        console.error('Error al eliminar imagen:', err);
        if (err.status !== 401) {
          this.showToast('Error al eliminar la imagen. Intenta nuevamente.', 'danger');
          this.deletingImageUrl.set(null);
          this.imageToDelete.set(null);
        }
      }
    });
  }

  // ── DRAG & DROP ─────────────────────────────────────────

  onDragOver(event: DragEvent, zone: 'portada' | 'gallery'): void {
    event.preventDefault();
    event.stopPropagation();
    if (zone === 'portada') this.isDraggingPortada.set(true);
    else this.isDraggingGallery.set(true);
  }

  onDragLeave(event: DragEvent, zone: 'portada' | 'gallery'): void {
    event.preventDefault();
    event.stopPropagation();
    if (zone === 'portada') this.isDraggingPortada.set(false);
    else this.isDraggingGallery.set(false);
  }

  onDrop(event: DragEvent, zone: 'portada' | 'gallery'): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDraggingPortada.set(false);
    this.isDraggingGallery.set(false);

    const files = event.dataTransfer?.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      this.showToast('Solo se permiten archivos de imagen.', 'danger');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.showToast('La imagen no debe superar los 5MB.', 'danger');
      return;
    }

    if (zone === 'portada') {
      this.portadaFile = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        this.portadaPreviewUrl.set(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      if (this.galleryImages().length >= 20) {
        this.showToast('Has alcanzado el límite máximo de 20 imágenes en la galería.', 'warning');
        return;
      }
      this.isUploadingGallery.set(true);
      this.multimediaService.uploadGalleryImage(this.businessId, file).subscribe({
        next: () => {
          this.showToast('Imagen agregada a la galería con éxito.', 'success');
          this.cargarDatos();
          this.isUploadingGallery.set(false);
        },
        error: (err) => {
          console.error('Error al subir imagen a galería (drag):', err);
          if (err.status !== 401) {
            this.showToast('Error al subir la imagen a la galería.', 'danger');
            this.isUploadingGallery.set(false);
          }
        }
      });
    }
  }

  // ── UTILIDADES ──────────────────────────────────────────

  getDisplayPortadaUrl(): string {
    const preview = this.portadaPreviewUrl();
    if (preview) {
      return preview;
    }
    const url = this.headerImageUrl();
    if (!url) {
      return 'assets/images/page-img/profile-bg1.jpg';
    }
    return `${url}?t=${this.portadaCacheBuster()}`;
  }

  showToast(msg: string, type: 'success' | 'danger' | 'info' | 'warning' = 'success'): void {
    this.toastMessage = msg;
    this.toastType = type;
    setTimeout(() => {
      if (this.toastMessage === msg) {
        this.toastMessage = null;
      }
    }, 4500);
  }
}
