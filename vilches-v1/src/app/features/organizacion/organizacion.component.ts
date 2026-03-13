import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Solución para directivas ngFor, ngIf y Pipes (date, slice)

@Component({
  selector: 'app-organizacion',
  standalone: true, // Configuración obligatoria para componentes modernos Angular 15+
  imports: [CommonModule], // Permite usar Angular estructural html
  templateUrl: './organizacion.component.html',
  styleUrls: ['./organizacion.component.css']
})
export class OrganizacionComponent implements OnInit {

  listaDestacados: any[] = [];
  listaPanoramas: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.cargarDatosDestacados();
    this.cargarDatosPanoramas();
  }

  cargarDatosDestacados() {
    this.listaDestacados = [
      {
        id: 1, 
        titulo: 'Fiesta de la Primavera Vilches', 
        fecha_inicio: '2026-09-21',               
        url_imagen: 'assets/images/page-img/hero.png', 
        slug: 'fiesta-primavera'                  
      },
      {
        id: 2, 
        titulo: 'Ruta Trekking Familiar', 
        fecha_inicio: '2026-10-15',               
        url_imagen: 'assets/images/page-img/trekking.png', 
        slug: 'trekking-familiar'  
      }
    ];
  }

  cargarDatosPanoramas() {
    this.listaPanoramas = [
      {
        id: 1,
        nombre: 'Cabañas Los Troncos', 
        descripcion: 'Hermosas cabañas equipadas en medio del bosque. Disfruta de la tranquilidad y la naturaleza con tu familia.', 
        imagen_portada: 'assets/images/page-img/cabins.png' 
      },
      {
        id: 2,
        nombre: 'Restaurante El Mirador', 
        descripcion: 'Comida típica chilena con la mejor vista de la reserva. Especialidad en pastel de choclo y empanadas.', 
        imagen_portada: 'assets/images/page-img/hero.png' 
      },
      {
         id: 3,
         nombre: 'Tours Guiados "El Peumo"', 
         descripcion: 'Recorridos guiados por los senderos de la reserva. Observación de flora y fauna nativa.', 
         imagen_portada: 'assets/images/page-img/trekking.png' 
      }
    ];
  }

  abrirRegistro() {
    console.log("Activando modal de registro para Turista...");
  }
}
