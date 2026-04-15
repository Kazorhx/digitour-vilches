import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumbs } from '../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-negocio',
  standalone: true,
  imports: [CommonModule, Breadcrumbs, RouterLink],
  templateUrl: './negocio.html',
  styleUrl: './negocio.css',
})
export class Negocio implements OnInit {
  // Inicializamos para evitar errores antes de que llegue la data
  bannerUrl: string = '';
  nombreNegocio: string = '';
  textoBanner: string = '';
  canjes: any[] = [];
  servicios: any[] = [];
  eventos: any[] = [];
  infoGeneral = { titulo: '', descripcion: '' };
  infoServicios = { titulo: '', descripcion: '' };
  galeria: any[] = [];
  mapaSeguro!: SafeResourceUrl;
  direccion: string = '';

  private sanitizer = inject(DomSanitizer);

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.http.get<any>('assets/data/negocio.json').subscribe(res => {
      this.bannerUrl = res.imagen_principal;
      this.nombreNegocio = res.nombre;
      this.textoBanner = res.texto_banner;
      this.canjes = res.canjes || [];
      this.servicios = res.servicios || [];
      this.eventos = res.eventos || [];
      this.galeria = res.galeria || [];
      this.infoGeneral = {
        titulo: res.titulo_seccion,
        descripcion: res.descripcion_seccion
      };
      this.infoServicios = {
        titulo: res.titulo_servicios,
        descripcion: res.descripcion_servicios
      };
      // Convertimos el link de texto en un "Link Seguro" para Angular
      if (res.googleMapsUrl) {
        this.mapaSeguro = this.sanitizer.bypassSecurityTrustResourceUrl(res.googleMapsUrl);
      }
      this.direccion = res.direccion;
    });
  }
  abrirRegistro() {
    console.log("Activando modal de registro para Turista...");
  }
}
