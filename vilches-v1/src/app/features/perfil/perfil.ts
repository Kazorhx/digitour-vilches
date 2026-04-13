import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
declare var $: any;

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  nickName: string = '';
  correo: string = '';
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
  comunasDisponibles: string[] = [];


  private http = inject(HttpClient);

  constructor(private router: Router) { }

  ngOnInit() {
    this.comunasDisponibles = ['Santiago', 'Valparaíso', 'Providencia', 'Curicó', 'Talca', 'Concepción', 'La Florida', 'Ñuñoa'];

    this.http.get<any>('assets/data/perfil3.json').subscribe(res => {
      this.nickName = res.nickName;
      this.correo = res.correo || '';
      this.telefono = res.telefono || '';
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

      this.movimientosPuntos = res.movimientosPuntos || [];
      this.eventos = res.eventos || [];

      console.log('Datos de perfil cargados:', res);

      setTimeout(() => {
        if ($('#puntosTable').length) {
          if ($.fn.DataTable.isDataTable('#puntosTable')) {
            $('#puntosTable').DataTable().destroy();
          }
          $('#puntosTable').DataTable({
            "paging": true,
            "lengthChange": true,
            "lengthMenu": [10, 25, 50, 100],
            "searching": true,
            "ordering": true,
            "info": true,
            "autoWidth": false,
            "language": {
              "url": "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
            }
          });
        }
      }, 0);
    });
  }

  descargarQR() {
    if (!this.qrImagenUrl) return;

    fetch(this.qrImagenUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `QR_Codigo_${this.codigo}.png`;

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch(error => {
        console.error('Error al intentar descargar el QR:', error);
      });
  }

  copiarCodigo() {
    if (this.codigo) {
      navigator.clipboard.writeText(this.codigo).then(() => {
        console.log('Código copiado: ' + this.codigo);
      }).catch(err => {
        console.error('Error al copiar el código:', err);
      });
    }
  }
}