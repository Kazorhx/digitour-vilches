import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-opciones-lectura-qr',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './opciones-lectura-qr.html',
  styleUrls: ['./opciones-lectura-qr.css']
})
export class OpcionesLecturaQrComponent implements OnInit {
  negocioId: string = 'Escaneando...';
  negocioName: string = 'Buscando usuario...';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    // Al no estar el ID en la ruta (/qr/:id), se asume que vendrá como query param: /admin-negocio/qr?id=ZP25
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.negocioId = params['id'];
        // Aquí en el futuro se llamará al endpoint con este ID para obtener el nombre real.
        // Por ahora lo simulamos:
        this.negocioName = this.negocioId === 'ZP25' ? 'PAPIDELFLOW' : 'Usuario QR: ' + this.negocioId;
      } else {
        this.negocioId = 'Sin ID';
        this.negocioName = 'QR Inválido';
      }
    });
  }

  goToConsumo(): void {
    this.router.navigate(['consumo'], { 
      relativeTo: this.route,
      queryParamsHandling: 'merge'
    });
  }
}
