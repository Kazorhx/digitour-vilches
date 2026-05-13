import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-consumo-qr',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './consumo-qr.html',
  styleUrls: ['./consumo-qr.css']
})
export class ConsumoQrComponent {
  montoVisual: string = '$';
  montoReal: number = 0;

  onMontoChange(event: any): void {
    let valor = event.target.value;
    
    // Remover todo lo que no sea dígito
    let soloNumeros = valor.replace(/\D/g, '');
    
    if (soloNumeros.length > 0) {
      this.montoReal = parseInt(soloNumeros, 10);
      
      // Doble validación por si ocurre un error de parseo
      if (!isNaN(this.montoReal)) {
        this.montoVisual = '$' + new Intl.NumberFormat('es-CL').format(this.montoReal);
      } else {
        this.montoReal = 0;
        this.montoVisual = '$';
      }
    } else {
      this.montoReal = 0;
      this.montoVisual = '$';
    }
    
    // TRUCO CLAVE: Forzar la actualización del input en el DOM.
    // Si el usuario escribe una letra, el 'montoVisual' no cambia,
    // por lo que Angular no actualiza la vista. Al forzarlo, borramos la letra instantáneamente.
    event.target.value = this.montoVisual;
  }

  aceptarConsumo(): void {
    console.log('Consumo aceptado. Monto a procesar:', this.montoReal);
    // Aquí irá la llamada al endpoint futuro
  }

  abrirPromo(promoId: number): void {
    console.log('Abriendo modal para promoción:', promoId);
    // Aquí irá la lógica para abrir el modal de promo
  }
}
