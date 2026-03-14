import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Solución para directivas ngFor, ngIf y Pipes (date, slice)
import { OrganizacionService } from './organizacion.service';

@Component({
  selector: 'app-organizacion',
  standalone: true, // Configuración obligatoria para componentes modernos Angular 15+
  imports: [CommonModule], // Permite usar Angular estructural html
  templateUrl: './organizacion.component.html',
  styleUrls: ['./organizacion.component.css']
})
export class OrganizacionComponent implements OnInit {

  listaPromociones: any[] = [];
  listaPanoramasCarrusel: any[] = [];
  
  listaPanoramas: any[] = [];
  categorias: string[] = ['Todos', 'Alojamiento', 'Gastronomía', 'Actividades'];
  categoriaSeleccionada: string = 'Todos';

  constructor(private organizacionService: OrganizacionService) { }

  ngOnInit(): void {
    this.cargarDatosAsincronos();
  }

  cargarDatosAsincronos() {
    // Simulando llamadas a Endpoints del Backend mediante subscripciones a Observables
    this.organizacionService.getPromociones().subscribe(data => {
      this.listaPromociones = data;
    });

    this.organizacionService.getPanoramasCarrusel().subscribe(data => {
      this.listaPanoramasCarrusel = data;
    });

    this.organizacionService.getPanoramas().subscribe(data => {
      this.listaPanoramas = data;
    });
  }

  seleccionarCategoria(cat: string) {
    this.categoriaSeleccionada = cat;
  }

  get panoramasFiltrados() {
    if (this.categoriaSeleccionada === 'Todos') {
      return this.listaPanoramas;
    }
    return this.listaPanoramas.filter(p => p.categoria === this.categoriaSeleccionada);
  }

  abrirRegistro() {
    console.log("Activando modal de registro para Turista...");
  }
  
  scrollCarrusel(contenedor: HTMLElement, direccion: number) {
    if (!contenedor || contenedor.children.length === 0) return;
    
    // Ancho exacto de 1 tarjeta + 1rem (16px) de gap (espaciado entre tarjetas)
    const cardWidth = (contenedor.children[0] as HTMLElement).offsetWidth + 16; 
    
    // Obtener qué tan a la izquierda podemos ir como máximo (-10px de margen de error)
    const maxScroll = contenedor.scrollWidth - contenedor.clientWidth;

    if (direccion === 1) { // Flecha Derecha (Avanzar)
      // Si llegamos al final, volvemos al inicio (Lógica cíclica infinita)
      if (contenedor.scrollLeft >= maxScroll - 10) {
        contenedor.scrollTo({ left: 0, behavior: 'smooth' }); 
      } else {
        // Avanzamos 1 tarjeta exacta
        contenedor.scrollBy({ left: cardWidth, behavior: 'smooth' }); 
      }
    } else { // Flecha Izquierda (Retroceder)
      // Si estamos en el inicio, vamos al final (Lógica cíclica infinita hacia atrás)
      if (contenedor.scrollLeft <= 10) {
        contenedor.scrollTo({ left: maxScroll, behavior: 'smooth' }); 
      } else {
        // Retrocedemos 1 tarjeta exacta
        contenedor.scrollBy({ left: -cardWidth, behavior: 'smooth' }); 
      }
    }
  }

}
