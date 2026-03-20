import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  // Inicializamos las variables para evitar errores de undefined en el template
  nickName: string = '';
  telefono: string = '';
  comuna: string = '';
  codigo: string = '';
  codigoArray: string[] = [];
  qrImagenUrl: string = '';
  anioNacimiento: string = '';
  genero: string = '';
  puntos: string = '';
  movimientosPuntos: any[] = [];
  eventos: any[] = [];

  private http = inject(HttpClient);

  constructor(private router: Router) {}

  ngOnInit() {
    this.http.get<any>('assets/data/perfil.json').subscribe(res => {
      this.nickName = res.nickName;
      this.telefono = res.telefono;
      this.comuna = res.comuna || '';
      this.codigo = res.codigo || '';
      this.anioNacimiento = res.anioNacimiento || '';
      this.genero = res.genero || '';
      this.puntos = res.puntos || '0';
      this.codigo = res.codigo;
      this.qrImagenUrl = res.qrImagen || 'assets/img/qr-default.png';

      if (this.codigo) {
        this.codigoArray = this.codigo.split('');
      }
      
      // Asignación de arreglos con fallback a vacío para evitar errores de iteración
      this.movimientosPuntos = res.movimientosPuntos || [];
      this.eventos = res.eventos || [];
      
      console.log('Datos de perfil cargados:', res);
    });
  }

  irAFormulario() {
    // Cambia '/registro-turista' por la ruta real de tu formulario en app-routing.module.ts
    this.router.navigate(['/registro-turista']);
  }

  descargarQR() {
    const link = document.createElement('a');
    link.href = this.qrImagenUrl;
    link.download = `QR_Codigo_${this.codigo}.png`;
    link.click();
  }

  // Estructura similar para métodos adicionales si los necesitas
  accionPerfil() {
    console.log("Ejecutando acción de usuario...");
  }
}